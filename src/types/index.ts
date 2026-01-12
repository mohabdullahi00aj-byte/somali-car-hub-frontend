export interface User {
  id: string;
  auth_id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: 'buyer' | 'seller' | 'admin';
  profile_image?: string;
  location?: string;
  is_verified: boolean;
  is_blocked: boolean;
  created_at: string;
}

export interface CarListing {
  id: string;
  seller_id: string;
  make: string;
  model: string;
  year: number;
  mileage: number;
  transmission: 'manual' | 'automatic';
  price_usd: number;
  price_sos: number;
  description?: string;
  location: string;
  images: string[];
  status: 'pending' | 'approved' | 'rejected' | 'sold';
  views: number;
  created_at: string;
  seller?: User;
}

export interface Transaction {
  id: string;
  buyer_id: string;
  seller_id: string;
  car_id: string;
  amount_usd: number;
  amount_sos: number;
  payment_method: 'edahab' | 'zaad' | 'paypal';
  payment_type: 'deposit' | 'full';
  transaction_id: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  car_id?: string;
  message: string;
  image_url?: string;
  is_read: boolean;
  created_at: string;
}
