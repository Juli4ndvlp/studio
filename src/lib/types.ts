export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'T-Shirts' | 'Hoodies' | 'Sneakers' | 'Accessories';
  sizes: string[];
  colors: string[];
  images: string[];
  isNew?: boolean;
  onSale?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
