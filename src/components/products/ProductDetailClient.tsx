"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { updateProduct } from "@/actions/products";
import type { Product, ProductFormData } from "@/lib/types";

interface ProductDetailClientProps {
  initialProduct: Product;
}

/** Client wrapper for product detail display and inline editing form. */
export function ProductDetailClient({ initialProduct }: ProductDetailClientProps) {
  const [product, setProduct] = useState(initialProduct);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const updatedFields: ProductFormData = {
      productName: formData.get("productName") as string,
      productVariant: formData.get("productVariant") as string,
      productPrice: parseFloat(formData.get("productPrice") as string),
    };

    startTransition(async () => {
      try {
        const updated = await updateProduct(product.id, updatedFields);
        setProduct(updated);
        setMessage("Product updated successfully.");
      } catch {
        setMessage("Failed to update product. Please try again.");
      }
    });
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to products
      </Link>

      {/* Product details — updates immediately after form submit */}
      <section className="mb-10 rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Product Details
        </p>
        <dl className="mt-6 space-y-4">
          <div>
            <dt className="text-xs uppercase tracking-wide text-zinc-400">
              ID
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {product.id}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-zinc-400">
              Name
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {product.productName}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-zinc-400">
              Variant
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {product.productVariant}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-zinc-400">
              Price
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              ${product.productPrice.toFixed(2)}
            </dd>
          </div>
        </dl>
      </section>

      {/* Edit form */}
      <section className="rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Edit Product
        </h2>
        <form
          key={`${product.id}-${product.productName}-${product.productVariant}-${product.productPrice}`}
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          <div>
            <label
              htmlFor="productName"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Name
            </label>
            <input
              id="productName"
              name="productName"
              type="text"
              required
              defaultValue={product.productName}
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500 dark:focus:ring-zinc-800"
            />
          </div>
          <div>
            <label
              htmlFor="productVariant"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Variant
            </label>
            <input
              id="productVariant"
              name="productVariant"
              type="text"
              required
              defaultValue={product.productVariant}
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500 dark:focus:ring-zinc-800"
            />
          </div>
          <div>
            <label
              htmlFor="productPrice"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Price ($)
            </label>
            <input
              id="productPrice"
              name="productPrice"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={product.productPrice}
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 transition-colors focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-500 dark:focus:ring-zinc-800"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            Save Changes
          </button>
          {message && (
            <p
              className={`text-sm ${
                message.includes("success")
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
              role="status"
            >
              {message}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
