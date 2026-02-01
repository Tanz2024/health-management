export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  fee: number;
  location: string;
  avgWaitMinutes?: number | null;
}
