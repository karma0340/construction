import { notFound } from "next/navigation";
import Link from "next/link";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
  products,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ brand?: string; sort?: string; inStock?: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: `Buy ${cat.name} Online in Hyderabad | Thai-builder`,
    description: `Buy ${cat.name} at best prices in Hyderabad. ${cat.description}. Fast delivery from top brands.`,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { brand, sort, inStock } = await searchParams;
  const category = getCategoryBySlug(slug);

  if (!category) notFound();

  let categoryProducts = getProductsByCategory(slug);
  if (brand) categoryProducts = categoryProducts.filter((p) => p.brand === brand);
  if (inStock === "true") categoryProducts = categoryProducts.filter((p) => p.inStock);
  if (sort === "price-asc") categoryProducts = [...categoryProducts].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") categoryProducts = [...categoryProducts].sort((a, b) => b.price - a.price);
  if (sort === "rating") categoryProducts = [...categoryProducts].sort((a, b) => b.rating - a.rating);

  const allBrands = [...new Set(getProductsByCategory(slug).map((p) => p.brand))];

  return (
    <div>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Header */}
      <div className="cat-header-banner">
        <div className="container">
          <div className="cat-header-content">
            <div className="cat-header-image" style={{ width: '100px', height: '100px', borderRadius: '12px', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.2)' }}>
              <img 
                src={
                  slug === "tmt-steel-bars" ? "/images/categories/tmt-steel.jpg" :
                  slug === "cement" ? "/images/categories/cement.jpg" :
                  slug === "red-bricks" ? "/images/categories/red-bricks.jpg" :
                  slug === "sand-aggregates" ? "/images/categories/sand.jpg" :
                  slug === "aac-blocks" ? "/images/categories/aac-blocks.jpg" :
                  slug === "roofing-sheets" ? "/images/categories/roofing-sheets.jpg" :
                  "/images/categories/cement.jpg"
                } 
                alt={category.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
            <div>
              <h1>{category.name}</h1>
              <p>{category.description}</p>
               <div className="cat-meta">
                <span className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> {category.productCount} Products</span>
                <span className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg> Free Delivery</span>
                <span className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> 100% Genuine</span>
              </div>
              {category.subcategories && (
                <div className="subcategories">
                  {category.subcategories.map((sub) => (
                    <Link key={sub.slug} href={`/category/${sub.slug}`} className="sub-tag">
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container" style={{ padding: "32px 16px" }}>
        <div className="cat-layout">
          {/* Sidebar Filters */}
          <aside className="sidebar">
            <div className="sidebar-section">
              <h3>Filter by Brand</h3>
              <div className="filter-list">
                <label className="filter-item">
                  <a href={`/category/${slug}`} className={!brand ? "active" : ""}>All Brands</a>
                </label>
                {allBrands.map((b) => (
                  <label key={b} className="filter-item">
                    <a
                      href={`/category/${slug}?brand=${encodeURIComponent(b)}${sort ? `&sort=${sort}` : ""}`}
                      className={brand === b ? "active" : ""}
                    >
                      {b}
                    </a>
                  </label>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3>Availability</h3>
              <div className="filter-list">
                <a href={`/category/${slug}${brand ? `?brand=${brand}` : ""}`} className={!inStock ? "filter-link" : "filter-link"}>
                  All Products
                </a>
                <a href={`/category/${slug}?inStock=true${brand ? `&brand=${brand}` : ""}`} className="filter-link">
                  In Stock Only
                </a>
              </div>
            </div>

            {/* Other categories */}
            <div className="sidebar-section">
              <h3>Other Categories</h3>
              <div className="filter-list">
                {categories
                  .filter((c) => c.slug !== slug)
                  .map((c) => (
                    <a key={c.id} href={`/category/${c.slug}`} className="filter-link">
                      {c.name} ({c.productCount})
                    </a>
                  ))}
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="products-area">
            {/* Sort bar */}
            <div className="sort-bar">
              <p className="results-count">
                Showing <strong>{categoryProducts.length}</strong> products
                {brand ? ` in ${brand}` : ""}
              </p>
              <div className="sort-options">
                <span>Sort by:</span>
                {[
                  { label: "Relevance", val: "" },
                  { label: "Price: Low to High", val: "price-asc" },
                  { label: "Price: High to Low", val: "price-desc" },
                  { label: "Top Rated", val: "rating" },
                ].map((s) => (
                  <a
                    key={s.val}
                    href={`/category/${slug}?sort=${s.val}${brand ? `&brand=${brand}` : ""}`}
                    className={`sort-btn ${(!sort && !s.val) || sort === s.val ? "active" : ""}`}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {categoryProducts.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: "64px" }}><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div>
                <h3>No products found</h3>
                <p>Try changing your filters or{" "}
                  <Link href={`/category/${slug}`}>view all {category.name}</Link>
                </p>
              </div>
            ) : (
              <div className="cat-products-grid">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SEO content */}
      <section className="seo-content">
        <div className="container">
          <h2>Buy {category.name} Online in Hyderabad</h2>
          <p>
            Thai-builder is Hyderabad&apos;s most trusted online platform for buying {category.name.toLowerCase()} and other construction materials. 
            We source directly from top manufacturers ensuring 100% genuine products at the best market prices. 
            Our team ensures fast and secure delivery right to your construction site anywhere in Hyderabad, 
            Secunderabad, and surrounding areas.
          </p>
        </div>
      </section>

      
    </div>
  );
}
