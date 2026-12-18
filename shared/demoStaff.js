// Keep the original demo logins and give each department two more team members.
function team(department, label, role, login, staffLabel) {
  return {
    department,
    label,
    members: [1, 2, 3].map(number => ({
      name: staffLabel + " " + number,
      role,
      department,
      email: login + (number === 1 ? "" : number) + "@hotel3d.local",
    })),
  };
}

export const demoTeams = [
  team("management", "Management", "admin", "admin", "Staff"),
  team("frontdesk", "Front desk", "frontdesk", "frontdesk", "Front Desk"),
  team("kitchen", "Kitchen", "chef", "chef", "Chef"),
  team("housekeeping", "Housekeeping", "housekeeping", "housekeeping", "Housekeeping"),
  team("maintenance", "Maintenance", "maintenance", "maintenance", "Maintenance"),
  team("it", "IT", "maintenance", "it", "IT"),
  team("electrician", "Electrical", "maintenance", "electrician", "Electrical"),
  team("plumber", "Plumbing", "maintenance", "plumber", "Plumbing"),
];
