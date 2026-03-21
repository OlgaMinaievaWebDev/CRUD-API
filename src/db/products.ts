import { Product, CreateProductInput } from '../models/product';
import crypto from 'node:crypto';

const products: Product[] = [];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function createProduct(data: CreateProductInput): Product {
  const idNum = crypto.randomUUID();

  const newProduct: Product = {
    id: idNum,
    name: data.name,
    description: data.description,
    price: data.price,
    category: data.category,
    inStock: data.inStock,
  };

  products.push(newProduct);
  return newProduct;
}

export function updateProduct(
  id: string,
  data: CreateProductInput,
): Product | undefined {
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return undefined;
  }

  products[index] = {
    id,
    ...data,
  };

  return products[index];
}

export function deleteProduct(id: string): boolean {
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return false;
  }

  products.splice(index, 1);
  return true;
}

export function clearProducts(): void {
  products.length = 0;
}
