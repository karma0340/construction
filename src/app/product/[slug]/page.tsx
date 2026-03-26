import ProductDetailClient from "@/components/ProductDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: Props) {
  return <ProductDetailClient params={params} />;
}
