/** Product shape returned by the warehouse mock API. */
export interface Product {
  id: number;
  productName: string;
  productVariant: string;
  productPrice: number;
}

/** Fields editable through the product detail form. */
export type ProductFormData = Omit<Product, "id">;
