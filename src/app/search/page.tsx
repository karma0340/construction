import Link from "next/link";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (q || "").toLowerCase().trim();

  const results = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.categoryName.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      )
    : [];

  return (
    <div>
      <div className="search-header">
        <div className="container">
          <h1>
            {query ? (
              <>
                Search Results for &ldquo;<span>{q}</span>&rdquo;
                <span className="result-count"> — {results.length} results</span>
              </>
            ) : (
              "Search Construction Materials"
            )}
          </h1>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Search</span>
          </nav>
        </div>
      </div>

      <div className="container" style={{ padding: "32px 16px" }}>
        {!query && (
          <div className="no-query">
            <div style={{ fontSize: "64px" }}>🔍</div>
            <h2>Search for Construction Materials</h2>
            <p>Try searching for &ldquo;cement&rdquo;, &ldquo;TMT steel&rdquo;, &ldquo;bricks&rdquo;, or any brand name</p>
          </div>
        )}

        {query && results.length === 0 && (
          <div className="no-results">
            <div style={{ fontSize: "64px" }}>😕</div>
            <h2>No results found for &ldquo;{q}&rdquo;</h2>
            <p>Try a different search term or browse our categories</p>
            <div className="suggestion-cats">
              {["cement", "tmt-steel-bars", "red-bricks", "sand-aggregates"].map((slug) => (
                <Link key={slug} href={`/category/${slug}`} className="btn-outline">
                  {slug.replace(/-/g, " ")}
                </Link>
              ))}
            </div>
          </div>
        )}

        {query && results.length > 0 && (
          <div className="search-results-grid">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      
    </div>
  );
}
