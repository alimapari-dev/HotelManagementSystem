from typing import Any, Dict, List

from ortools.sat.python import cp_model


DEFAULT_WEIGHTS = {
    "skillMatch": 35,
    "travelTime": 25,
    "workload": 20,
    "aiSuitability": 15,
    "locationFreshness": 5,
}


def _candidate_score(
    task: Dict[str, Any],
    cand: Dict[str, Any],
    weights: Dict[str, float],
) -> tuple[int, List[str]]:
    reasons: List[str] = ["DEPARTMENT_MATCH"]
    score = 0.0

    required_skills = [s.lower().strip() for s in task.get("requiredSkills", []) if s]
    cand_skills = [s.lower().strip() for s in cand.get("skills", []) if s]
    if required_skills:
        matched = sum(1 for s in required_skills if s in cand_skills)
        ratio = matched / len(required_skills)
        score += ratio * weights.get("skillMatch", 35)
        if matched == len(required_skills):
            reasons.append("SKILL_MATCH")
        elif matched > 0:
            reasons.append("PARTIAL_SKILL_MATCH")
        else:
            reasons.append("NO_SPECIALIST_SKILL")
    else:
        score += weights.get("skillMatch", 35) * 0.7

    travel_sec = cand.get("estimatedTravelTimeSec")
    if travel_sec is not None and travel_sec >= 0:
        travel_factor = max(0.0, 1.0 - (float(travel_sec) / 600.0))
        score += travel_factor * weights.get("travelTime", 25)
        if travel_sec <= 120:
            reasons.append("LOW_TRAVEL_TIME")
        elif travel_sec >= 300:
            reasons.append("HIGH_TRAVEL_TIME")
    else:
        score += weights.get("travelTime", 25) * 0.35

    active_tasks = int(cand.get("activeTasks", 0))
    max_tasks = max(1, int(cand.get("maxConcurrentTasks", 3)))
    workload_factor = max(0.0, 1.0 - (active_tasks / max_tasks))
    score += workload_factor * weights.get("workload", 20)
    if active_tasks == 0:
        reasons.append("LOW_WORKLOAD")
    elif active_tasks >= max_tasks - 1:
        reasons.append("HIGHER_WORKLOAD")

    if cand.get("locationFresh", False):
        score += weights.get("locationFreshness", 5)
    else:
        reasons.append("STALE_LOCATION")

    ai_score = cand.get("aiScore")
    if ai_score is not None:
        normalized_ai = max(0.0, min(1.0, float(ai_score) / 100.0 if float(ai_score) > 1.0 else float(ai_score)))
        score += normalized_ai * weights.get("aiSuitability", 15)
        if normalized_ai >= 0.75:
            reasons.append("AI_RECOMMENDED")

    return int(round(score * 100)), reasons


class OrToolsOptimizer:
    def optimize(
        self,
        tasks: List[Dict[str, Any]],
        candidates_by_task: Dict[str, List[Dict[str, Any]]],
        weights: Dict[str, float] | None = None,
    ) -> Dict[str, Any]:
        active_weights = {**DEFAULT_WEIGHTS, **(weights or {})}
        if not tasks:
            return {"status": "OPTIMAL", "assignments": [], "unassignedTaskIds": []}

        model = cp_model.CpModel()
        variables: Dict[tuple[str, str], cp_model.IntVar] = {}
        scores: Dict[tuple[str, str], int] = {}
        reasons_map: Dict[tuple[str, str], List[str]] = {}
        employee_capacity: Dict[str, int] = {}
        employee_active: Dict[str, int] = {}

        for task in tasks:
            tid = str(task["taskId"])
            cands = candidates_by_task.get(tid, [])
            for cand in cands:
                eid = str(cand["employeeId"])
                if not cand.get("eligible", True):
                    continue
                var = model.NewBoolVar(f"assign_{tid}_{eid}")
                variables[(tid, eid)] = var
                sc, rs = _candidate_score(task, cand, active_weights)
                urgency_bonus = {"critical": 300, "high": 150, "medium": 50, "low": 0}.get(
                    str(task.get("priority", "medium")).lower(), 0
                )
                scores[(tid, eid)] = sc + urgency_bonus
                reasons_map[(tid, eid)] = rs
                employee_capacity[eid] = max(1, int(cand.get("maxConcurrentTasks", 3)))
                employee_active[eid] = int(cand.get("activeTasks", 0))

        # Each task gets at most one employee
        task_assigned_vars = {}
        for task in tasks:
            tid = str(task["taskId"])
            t_vars = [var for (t, _e), var in variables.items() if t == tid]
            if t_vars:
                model.Add(sum(t_vars) <= 1)
                task_assigned_vars[tid] = t_vars

        # Respect employee remaining capacity across simultaneous tasks
        for eid, cap in employee_capacity.items():
            remaining = max(0, cap - employee_active.get(eid, 0))
            e_vars = [var for (_t, e), var in variables.items() if e == eid]
            if e_vars:
                model.Add(sum(e_vars) <= remaining)

        # Objective: maximize assigned tasks strongly, then maximize quality score
        BIG_ASSIGN_BONUS = 100000
        model.Maximize(
            sum(
                (BIG_ASSIGN_BONUS + scores[key]) * var
                for key, var in variables.items()
            )
        )

        solver = cp_model.CpSolver()
        solver.parameters.max_time_in_seconds = 3.0
        status_code = solver.Solve(model)
        status_name = solver.StatusName(status_code)

        assignments: List[Dict[str, Any]] = []
        unassigned: List[str] = []
        for task in tasks:
            tid = str(task["taskId"])
            chosen = None
            for (t, eid), var in variables.items():
                if t == tid and solver.Value(var) == 1:
                    chosen = (eid, scores[(t, eid)] / 100.0, reasons_map[(t, eid)])
                    break
            if chosen:
                assignments.append(
                    {
                        "taskId": tid,
                        "employeeId": chosen[0],
                        "score": round(chosen[1], 2),
                        "reasonCodes": chosen[2],
                    }
                )
            else:
                unassigned.append(tid)

        return {
            "status": status_name,
            "assignments": assignments,
            "unassignedTaskIds": unassigned,
            "weightsUsed": active_weights,
        }
