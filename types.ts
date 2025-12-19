
export enum PropertyStatus {
  SOLD = 'SOLD', // Red: General Sold
  RENTAL = 'RENTAL', // Blue: For Rent
  SUCCESS = 'SUCCESS' // Green: Sold by Dalilak
}

export interface Property {
  id: string;
  lat: number;
  lng: number;
  address: string;
  price: string;
  status: PropertyStatus;
  images: string[]; // تم التغيير لدعم عدة صور
  description: string;
  createdAt: number;
}

export interface MapFilters {
  showSold: boolean;
  showRent: boolean;
  showSuccess: boolean;
}
