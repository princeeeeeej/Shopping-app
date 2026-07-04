export interface DataItem {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: { rate: number; count: number }
}

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>, qty?: number) => void
  removeItem: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
}