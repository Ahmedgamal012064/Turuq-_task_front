export interface Product {
  id: number;
  productName: string;
  productVariant: string;
  productPrice: number;
}

export type ProductFormData = Omit<Product, "id">;
