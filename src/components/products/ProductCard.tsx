import Link from "next/link";
import { Package } from "lucide-react";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

/** Clickable card linking to a product's detail page. */
export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 transition-colors group-hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-zinc-700">
          <Package className="h-4 w-4" aria-hidden />
        </div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          ID #{product.id}
        </span>
      </div>
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
        {product.productName}
      </h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        {product.productVariant}
      </p>
      <p className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-50">
        ${product.productPrice.toFixed(2)}
      </p>
    </Link>
  );
}
