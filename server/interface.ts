// types/Event.ts
export interface EventData {
  id?: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  address: string;
  image: string;
  organizerName: string;
  organizerAvatar?: string;
  spotsLeft: number;
  totalSpots: number;
  description: string;
  requirements: string[];
  contactEmail: string;
  contactPhone: string;
  createdAt?: Date;
  status:string;
  registrations:number;
}

export interface AuthUser {
  uid: string;
  email: string;
  name?: string;
}