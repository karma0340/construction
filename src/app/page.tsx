import Link from "next/link";
import {
  categories,
  getBestSellers,
  getFeaturedProducts,
  blogs,
  testimonials,
  products,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const bestSellers = getBestSellers();
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Price Ticker */}
      <div className="price-ticker">
        <div className="ticker-label">📢 TODAY&apos;S PRICES:</div>
        <div className="ticker-wrap">
          <div className="marquee-inner">
            {[
              "Ultratech PPC Cement 50kg — ₹420/bag",
              "ACC Gold Cement 50kg — ₹400/bag",
              "JSPL TMT 12mm Fe500D — ₹68,500/MT",
              "Vizag TMT 8mm — ₹70,000/MT",
              "River Sand — ₹15,000/brass",
              "Red Bricks (1000 pcs) — ₹8,500",
              "Ramco PPC Cement 50kg — ₹390/bag",
            ].join("   •   ")}
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-inner">
            {/* Main Banner */}
            <div className="hero-main-banner">
              <div className="hero-content">
                <span className="hero-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px', verticalAlign: 'middle', display: 'inline-block'}}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                  Hyderabad&apos;s #1 Construction Store
                </span>
                <h1>Buy Building Materials<br /><span>Online at Best Price</span></h1>
                <p>Cement, TMT Steel, Bricks, Sand & more — directly from top brands to your site. Free delivery above ₹5,000.</p>
                <div className="hero-btns">
                  <Link href="/category/cement" className="btn-primary" id="hero-shop-btn">
                    Shop Now
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </Link>
                  <Link href="/contact" className="btn-outline">Get a Quote</Link>
                </div>
                <div className="hero-stats">
                  {[
                    { num: "5000+", label: "Orders Delivered" },
                    { num: "200+", label: "Products" },
                    { num: "4.8★", label: "Avg Rating" },
                  ].map((s) => (
                    <div key={s.num} className="hero-stat">
                      <div className="stat-num">{s.num}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="hero-image-area">
                <div className="hero-product-showcase">
                  <div className="showcase-circle" />
                  <div className="showcase-products">
                    {[
                      { image: "/images/categories/tmt-steel.jpg", name: "TMT Steel", price: "₹68,500/MT" },
                      { image: "/images/categories/cement.jpg", name: "Cement", price: "₹390/bag" },
                      { image: "/images/categories/red-bricks.jpg", name: "Red Bricks", price: "₹8,500/1000" },
                      { image: "/images/categories/sand.jpg", name: "River Sand", price: "₹15,000/brass" },
                    ].map((p, i) => (
                      <div key={i} className={`showcase-item showcase-item-${i}`}>
                        <img src={p.image} alt={p.name} style={{ width: '30px', height: '30px', objectFit: 'cover', borderRadius: '4px' }} />
                        <div>
                          <div className="showcase-name">{p.name}</div>
                          <div className="showcase-price">{p.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Side banners */}
            <div className="hero-side-banners">
              <div className="side-banner side-banner-1">
                <div>
                  <div className="side-banner-tag">BEST SELLER</div>
                  <h3>Ultratech PPC Cement</h3>
                  <p>₹420 per bag</p>
                  <Link href="/product/ultratech-ppc-50kg">Shop Now →</Link>
                </div>
              </div>
              <div className="side-banner side-banner-2">
                <div>
                  <div className="side-banner-tag">TOP RATED</div>
                  <h3>JSPL TMT Steel 12mm</h3>
                  <p>₹68,500 per MT</p>
                  <Link href="/product/jspl-12mm-fe500d">Shop Now →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="trust-bar">
        <div className="container">
          <div className="trust-items">
            {[
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>, text: "Free Delivery on ₹5,000+" },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>, text: "100% Genuine Brands" },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>, text: "Best Market Price" },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>, text: "24/7 Customer Support" },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>, text: "Easy Returns" },
            ].map((t) => (
              <div key={t.text} className="trust-item">
                <span className="trust-icon">{t.icon}</span>
                <span>{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shop by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Shop By Category</h2>
              <p className="section-subtitle">Browse our wide range of construction materials</p>
            </div>
            <Link href="/category/cement" className="btn-outline">View All</Link>
          </div>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`} className="category-card" id={`cat-${cat.slug}`}>
                <div className="cat-emoji">
                  <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                </div>
                <div className="cat-info">
                  <h3>{cat.name}</h3>
                  <p>{cat.productCount} Products</p>
                </div>
                <div className="cat-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Selling Cement Brands */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Best Selling Cement Brands</h2>
              <p className="section-subtitle">Top quality cement from India&apos;s leading manufacturers</p>
            </div>
            <Link href="/category/cement" className="btn-outline">View All Cement</Link>
          </div>
          <div className="cement-brands">
            {[
              { name: "UltraTech", image: "/images/products/b9-shree-opc-315x315.jpg" },
              { name: "ACC", image: "/images/products/acc-CEMENT-315x315.png" },
              { name: "Priya", image: "/images/products/b9-priya-opc-315x315.jpg" },
              { name: "Birla A1", image: "/images/products/b9-birla-a1-opc-315x315.jpg" },
              { name: "Nagarjuna", image: "/images/products/b9-nagarjuna-opc-315x315.jpg" },
              { name: "Ambuja", image: "/images/products/b9-ambuja-opc-315x315.jpg" }
            ].map((brand, i) => (
              <Link
                key={brand.name}
                href={`/category/cement?brand=${encodeURIComponent(brand.name)}`}
                className="brand-card"
                id={`brand-${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="brand-logo" style={{ background: 'white', border: '1px solid var(--border)' }}>
                  <img src={brand.image} alt={brand.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '8px' }} />
                </div>
                <span>{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / Best Seller Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Best Selling Products</h2>
              <p className="section-subtitle">Most ordered construction materials in Hyderabad</p>
            </div>
            <Link href="/category/cement" className="btn-outline">View All</Link>
          </div>
          <div className="products-grid">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-grid">
            <div className="promo-card promo-delivery">
              <div className="promo-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg></div>
              <h3>Same Day Delivery</h3>
              <p>Order before 12 PM for same-day delivery within Hyderabad limits on select products.</p>
              <Link href="/category/cement">Order Now →</Link>
            </div>
            <div className="promo-card promo-bulk">
              <div className="promo-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg></div>
              <h3>Bulk Order Discounts</h3>
              <p>Special pricing for construction companies and large orders. Get up to 15% extra discount!</p>
              <Link href="/contact">Get Quote →</Link>
            </div>
            <div className="promo-card promo-calculator">
              <div className="promo-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="14.01"></line><line x1="16" y1="18" x2="16" y2="18.01"></line><line x1="8" y1="14" x2="8" y2="14.01"></line><line x1="8" y1="18" x2="8" y2="18.01"></line><line x1="12" y1="14" x2="12" y2="14.01"></line><line x1="12" y1="18" x2="12" y2="18.01"></line></svg></div>
              <h3>Material Calculator</h3>
              <p>Estimate how much material you need for your project. Enter floor area and get instant estimates.</p>
              <Link href="/calculator">Calculate →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TMT Steel section */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">TMT Steel Bars</h2>
              <p className="section-subtitle">High-strength Fe 500D & Fe 550D steel bars from top manufacturers</p>
            </div>
            <Link href="/category/tmt-steel-bars" className="btn-outline">View All Steel</Link>
          </div>
          <div className="products-grid">
            {products.filter(p => p.categorySlug === "tmt-steel-bars").map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Trusted by 5000+ construction projects across Hyderabad</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card">
                <div className="test-stars">{"★".repeat(t.rating)}</div>
                <p className="test-text">&ldquo;{t.text}&rdquo;</p>
                <div className="test-author">
                  <div className="test-avatar">{t.name[0]}</div>
                  <div>
                    <div className="test-name">{t.name}</div>
                    <div className="test-location">📍 {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Blog & Buying Guide</h2>
              <p className="section-subtitle">Expert advice for smarter construction purchases</p>
            </div>
            <Link href="/blogs" className="btn-outline">View All Articles</Link>
          </div>
          <div className="blogs-grid">
            {blogs.map((blog) => (
              <article key={blog.id} className="blog-card">
                <div className="blog-image">
                  <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span className="badge badge-orange">{blog.readTime}</span>
                    <span className="blog-date">
                      {new Date(blog.date).toLocaleDateString("en-IN", {
                        year: "numeric", month: "short", day: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <Link href={`/blog/${blog.slug}`} className="blog-read-more">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div>
              <h2>Need Building Materials in Bulk?</h2>
              <p>Get exclusive pricing for large orders. Our team will contact you within 2 hours.</p>
            </div>
            <div className="cta-actions">
              <a href="tel:+919876543210" className="btn-primary" id="cta-call-btn" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                Call Now: +91 98765 43210
              </a>
              <Link href="/contact" className="btn-outline" style={{borderColor: "white", color: "white"}}>
                Request Callback
              </Link>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
}
