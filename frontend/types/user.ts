export interface User {
  id: string;
  name: string;
  role: "patient" | "doctor" | "admin";
}
