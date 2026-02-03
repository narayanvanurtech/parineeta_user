import { API_BASE_URL } from "@/components/ApiUrl";
import ProductDetailClient from "./ProductDetailClient";

type PageProps = {
  params: {
    productId: string;
    variantId: string;
  };
};

async function getProduct(productId: string) {
  const res = await fetch(
    `${API_BASE_URL}/products/${productId}`,
    {
      cache: "no-store",
      credentials: "include",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  return res.json();
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { productId, variantId } = await params;

  const data = await getProduct(productId);

  const product = data.product;

  // ✅ FIND INITIAL VARIANT USING variantId
  const variant = product.variants.find(
    (v: any) => v._id === variantId
  );

  if (!variant) {
    throw new Error("Variant not found");
  }

  return (
    <ProductDetailClient
      product={product}
      variant={variant}
    />
  );
}
