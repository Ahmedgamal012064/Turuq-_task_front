import { notFound } from "next/navigation";
import { getProductById } from "@/actions/products";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

/** Product detail page with read-only summary and editable form. */
export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient initialProduct={product} />;
}
