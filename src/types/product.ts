export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'IN_STOCK' | 'OUT_OF_STOCK';
}
