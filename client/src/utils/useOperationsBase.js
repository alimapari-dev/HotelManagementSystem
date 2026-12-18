import { useMatch } from "react-router-dom";

export function useOperationsBase() {
  return useMatch("/super-admin/*") ? "/super-admin" : "/admin";
}
