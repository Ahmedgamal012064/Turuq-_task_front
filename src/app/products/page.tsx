import { Suspense } from "react";
import { Package } from "lucide-react";
import { getProducts } from "@/actions/products";
import { ProductCard } from "@/components/products/ProductCard";

/** Async server component that loads and renders the product grid. */
async function ProductList() {
  const products = await getProducts();

  if (products.length === 0) {
    return (
      <p className="text-center text-zinc-500 dark:text-zinc-400">
        No products found in the warehouse.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="h-40 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800"
        />
      ))}
    </div>
  );
}

/** Products listing page — fetches data via server action. */
export default function ProductsPage() {
  return (
    <div className="px-6 py-10">
      <header className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
          <Package className="h-5 w-5 text-zinc-600 dark:text-zinc-300" aria-hidden />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Products
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            All items currently in the warehouse
          </p>
        </div>
      </header>

      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList />
      </Suspense>
    </div>
  );
}
