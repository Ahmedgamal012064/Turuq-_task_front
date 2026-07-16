import Link from "next/link";

/** 404 page for missing products. */
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Product not found
      </h1>
      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        The product you are looking for does not exist.
      </p>
      <Link
        href="/products"
        className="mt-6 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Back to products
      </Link>
    </div>
  );
}
