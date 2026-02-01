export interface Appointment {
  id: string;
  doctor: string;
  date: string;
  status: "upcoming" | "completed" | "cancelled";
}
