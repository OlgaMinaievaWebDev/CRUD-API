export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'electronics' | 'books' | 'clothing';
  inStock: boolean;
};

export type CreateProductInput = {
  name: string;
  description: string;
  price: number;
  category: 'electronics' | 'books' | 'clothing';
  inStock: boolean;
};
