export interface Toy {
  id: number;
  name: string;
  description: string;
  type: string;
  age: string;
  targetGroup: string;
  productionDate: string;
  price: number;
  reviews: string[];
  status?: 'rezervisano' | 'pristiglo' | 'otkazano';
  rating?: number;
}