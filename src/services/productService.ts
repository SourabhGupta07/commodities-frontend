import { Product } from '../types/product';

let products: Product[] = [
  { id: 1, name: 'Wheat', category: 'Grain', price: 24, stock: 120, status: 'IN_STOCK' },
  { id: 2, name: 'Rice', category: 'Grain', price: 32, stock: 80, status: 'IN_STOCK' },
  { id: 3, name: 'Sugar', category: 'Grocery', price: 45, stock: 0, status: 'OUT_OF_STOCK' },
];

export async function getProducts(): Promise<Product[]> {
  await new Promise((res) => setTimeout(res, 300));
  return products;
}

export async function addProduct(product: Omit<Product, 'id'>): Promise<Product> {
  await new Promise((res) => setTimeout(res, 300));
  const newProduct: Product = {
    ...product,
    id: Date.now(),
  };
  products = [...products, newProduct];
  return newProduct;
}

export async function updateProduct(updated: Product): Promise<Product> {
  await new Promise((res) => setTimeout(res, 300));
  products = products.map((p) => (p.id === updated.id ? updated : p));
  return updated;
}
