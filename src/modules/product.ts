export interface Product {
  id: number;
  name: string;
  price: number;
}

export default function createProduct(
  name: string,
  price: number
): Product {
  return {
    id: 101,
    name,
    price
  };
}