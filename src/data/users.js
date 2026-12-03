export const initialUsers = [
  { id: 1, name: "A. Nachiappan", email: "nachiappan@lexandmarx.in", role: "Admin", active: true, lastLogin: "Today, 08:45" },
  { id: 2, name: "S. Priyadharshini", email: "priya@lexandmarx.in", role: "Advocate", active: true, lastLogin: "Yesterday" },
  { id: 3, name: "R. Karthikeyan", email: "karthik@lexandmarx.in", role: "Junior", active: true, lastLogin: "26 Nov 2026" },
  { id: 4, name: "M. Selvi", email: "selvi@lexandmarx.in", role: "Clerk", active: false, lastLogin: "12 Oct 2026" },
];
export const roleList = ["Admin", "Advocate", "Junior", "Clerk"];
export const permissions = [
  ["View cases", true, true, true, true],
  ["Add / edit cases", true, true, true, false],
  ["Delete cases", true, false, false, false],
  ["Manage connections", true, false, false, false],
  ["Manage users", true, false, false, false],
];
