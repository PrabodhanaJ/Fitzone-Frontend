export enum ServiceCategory {
   STRENGTH_TRAINING = 'STRENGTH_TRAINING',
  CARDIO = 'CARDIO',
  YOGA_CLASSES = 'YOGA_CLASSES',
  PERSONAL_TRAINING = 'PERSONAL_TRAINING',
  NUTRITION_COUNSELING = 'NUTRITION_COUNSELING'
}

export interface Service {
  id: number;
  name: string;
  category: ServiceCategory;
  imageUrl: string;
  description: string;
}

export interface ServiceRequest {
  name: string;
  category: ServiceCategory;
  imageFile: File | null;
  description: string;
}