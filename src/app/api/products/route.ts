import { NextRequest, NextResponse } from "next/server";
import { products, categories } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const brand = searchParams.get("brand");
  const sort = searchParams.get("sort");
  const q = searchParams.get("q");
  const limit = parseInt(searchParams.get("limit") || "50");

  let result = [...products];

  if (category) result = result.filter((p) => p.categorySlug === category);
  if (brand) result = result.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
  if (q) {
    const query = q.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query)
    );
  }
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

  return NextResponse.json({
    products: result.slice(0, limit),
    total: result.length,
    categories: categories,
  });
}
