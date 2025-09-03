export interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  availability: "morning" | "afternoon" | "all-day";
}

export interface Clinic {
  id: string;
  name: string;
  specialization: string;
  address: string;
  doctors: Doctor[];
  reviews: Review[];
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Appointment {
  id: string;
  clinic: Clinic;
  doctor: Doctor;
  date: Date;
  user: User;
}

export interface HealthTip {
    id: number;
    title: string;
    content: string;
    category: string;
}
