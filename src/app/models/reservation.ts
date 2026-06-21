import { Toy } from './toy';

export interface Reservation {
  id: number;
  userId: number;
  toy: Toy;
  status: 'rezervisano' | 'pristiglo' | 'otkazano';
  reservedAt: string;
  quantity: number;
  rating?: number;
}