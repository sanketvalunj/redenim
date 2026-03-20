// Shared TypeScript types (used by frontend)
export interface Product {
  _id: string; name: string; desc: string;
  price: number; category: 'curtain'|'bag'|'pouch'|'jeans';
  icon: string; badge?: string; images: string[]; stock: number;
}
export interface CartItem extends Product { qty: number }
export interface Donation {
  _id: string; name: string; contact: string;
  city: string; quantity: number;
  pickup: 'home_pickup'|'drop_off'|'courier';
  status: 'pending'|'scheduled'|'received'|'processed';
}
export interface User {
  id: string; name: string; email: string;
  role: 'user'|'admin'; membership: string; totalDonated: number;
}
