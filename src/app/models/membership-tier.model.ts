export interface MembershipTier {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  featured: boolean;
  features: string[];
  buttonColor: 'primary' | 'accent' | 'warn';
}