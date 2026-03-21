export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
};

export type CreateProductInput = {
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
};
