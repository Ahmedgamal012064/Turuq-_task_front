"use server";

import { revalidatePath } from "next/cache";
import { API_BASE_URL } from "@/lib/constants";
import type { Product, ProductFormData } from "@/lib/types";

/** Fetch all warehouse products from the mock API. */
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API_BASE_URL, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

/** Fetch a single product by ID. */
export async function getProductById(id: string): Promise<Product | null> {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    next: { revalidate: 60 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

/** Update product details and refresh cached pages. */
export async function updateProduct(
  id: number,
  data: ProductFormData,
): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update product");
  }

  const updatedProduct: Product = await response.json();

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);

  return updatedProduct;
}
