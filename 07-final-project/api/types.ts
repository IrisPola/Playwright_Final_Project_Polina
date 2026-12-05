export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  price: number;
  stock: number;
  inStock: boolean;
  rating: number;
  description: string;
}

export interface CartItem {
  bookId: number;
  title: string;
  price: number;
  quantity: number;
  lineTotal: number;
}

export interface Cart {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discountPercent: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  postcode: string;
}

export interface Order {
  id: number;
  userId: number;
  status: 'placed' | 'cancelled';
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discountPercent: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode?: string;
  shippingAddress: ShippingAddress;
  createdAt: string;
}
