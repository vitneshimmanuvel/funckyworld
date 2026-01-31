
export interface Game {
  id: string;
  name: string;
  description: string;
  ageRange: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  imageUrl: string;
  price: number;
}

export interface TimeSlot {
  time: string;
  available: number;
  total: number;
}

export interface Booking {
  id: string;
  gameId: string;
  gameName: string;
  date: string;
  timeSlot: string;
  playerCount: number;
  totalPrice: number;
  timestamp: number;
  qrCode: string;
}

export type BookingStep = 'ACTIVITY' | 'DATE_TIME' | 'PLAYERS' | 'CONFIRMATION';
