export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  image: string;
  popular: boolean;
  category: 'classic' | 'volume' | 'infills' | 'care';
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: string;
  date: string; // e.g., "Tuesday, July 14"
  time: string; // e.g., "11:30 AM"
  artistName: string;
  artistImage: string;
  location: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  depositPaid: number;
  remainingBalance: number;
}

export type ActiveScreen = 'dashboard' | 'explore' | 'select-slot' | 'secure-booking' | 'directions' | 'care-guide';

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}
