"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { getProductBySlug, products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailClient({ params }: Props) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(product?.minOrderQty || 1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews">("desc");

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <div style={{ fontSize: "64px" }}><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div>
        <h1 style={{ fontSize: "24px", margin: "16px 0 8px" }}>Product Not Found</h1>
        <Link href="/" style={{ color: "var(--primary)" }}>← Back to Home</Link>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={`/category/${product.categorySlug}`}>{product.categoryName}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <div className="container" style={{ padding: "32px 16px" }}>
        <div className="product-layout">
          {/* Left: images */}
          <div className="product-images">
            <div className="main-image">
              <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "20px" }} />
              {product.badge && (
                <div className="product-main-badge">{product.badge}</div>
              )}
            </div>
            <div className="image-thumbs">
              {product.images.map((img, i) => (
                <div key={i} className={`thumb ${i === 0 ? "active" : ""}`}>
                  <img src={img} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="product-info">
            <div className="product-brand-tag">{product.brand}</div>
            <h1 className="product-name">{product.name}</h1>

            {/* Rating */}
            <div className="product-rating">
              <span className="stars-lg">{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}</span>
              <span className="rating-num-lg">{product.rating}/5</span>
              <span className="rating-sep">|</span>
              <span className="review-count-lg">{product.reviewCount} Reviews</span>
              {product.inStock && <span className="stock-badge">✓ In Stock</span>}
            </div>

            {/* Price */}
            <div className="product-price-block">
              <div className="product-price">₹{product.price.toLocaleString("en-IN")}</div>
              {product.originalPrice && (
                <div className="price-row">
                  <span className="original-price-lg">₹{product.originalPrice.toLocaleString("en-IN")}</span>
                  <span className="discount-badge">-{discount}% OFF</span>
                </div>
              )}
              <div className="price-unit">per {product.unit}</div>
              {product.minOrderQty > 1 && (
                <div className="min-order-note">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle', display: 'inline-block'}}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                  Minimum order quantity: {product.minOrderQty} {product.unit}s
                </div>
              )}
            </div>

            {/* Delivery info */}
            <div className="delivery-info">
              <div className="delivery-item">
                <span className="delivery-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg></span>
                <div>
                  <strong>Free Delivery</strong>
                  <p>On orders above ₹5,000 within Hyderabad</p>
                </div>
              </div>
              <div className="delivery-item">
                <span className="delivery-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></span>
                <div>
                  <strong>100% Genuine</strong>
                  <p>Sourced directly from {product.brand}</p>
                </div>
              </div>
              <div className="delivery-item">
                <span className="delivery-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg></span>
                <div>
                  <strong>Easy Returns</strong>
                  <p>7-day return policy</p>
                </div>
              </div>
            </div>

            {/* Quantity & Add to cart */}
            <div className="quantity-section">
              <div className="qty-control">
                <button
                  onClick={() => setQuantity(Math.max(product.minOrderQty, quantity - 1))}
                  aria-label="Decrease quantity"
                  id="qty-decrease"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  min={product.minOrderQty}
                  onChange={(e) => setQuantity(Math.max(product.minOrderQty, Number(e.target.value)))}
                  aria-label="Quantity"
                  id="product-quantity"
                />
                <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" id="qty-increase">+</button>
              </div>
              <div className="cart-actions">
                <button
                  className={`add-cart-main ${added ? "added" : ""}`}
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  id="add-to-cart-main"
                >
                  {added ? "✓ Added to Cart!" : <span className="flex items-center justify-center gap-2"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg> Add to Cart</span>}
                </button>
                <Link href="/cart" className="buy-now-btn" id="buy-now-btn">
                  Buy Now
                </Link>
              </div>
            </div>

            {/* Share / Save */}
            <div className="product-actions-row">
              <button className="action-link" aria-label="Add to wishlist"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle', display: 'inline-block'}}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg> Save to Wishlist</button>
              <button className="action-link" aria-label="Share product"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle', display: 'inline-block'}}><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg> Share</button>
              <a href="tel:+919876543210" className="action-link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle', display: 'inline-block'}}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> Call for Price</a>
            </div>
          </div>
        </div>

        {/* Tabs: Description, Specs, Reviews */}
        <div className="product-tabs">
          <div className="tabs-header" role="tablist">
            {(["desc", "specs", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
                role="tab"
                aria-selected={activeTab === tab}
                id={`tab-${tab}`}
              >
                {tab === "desc" ? "Description" : tab === "specs" ? "Specifications" : "Reviews"}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === "desc" && (
              <div className="description-content">
                <p>{product.description}</p>
                <ul>
                  <li>✅ Directly sourced from {product.brand}</li>
                  <li>✅ 100% genuine product with manufacturer warranty</li>
                  <li>✅ Quality tested before delivery</li>
                  <li>✅ Available for bulk orders with special pricing</li>
                </ul>
              </div>
            )}
            {activeTab === "specs" && (
              <div className="specs-table">
                <table>
                  <tbody>
                    {product.specifications.map((spec) => (
                      <tr key={spec.label}>
                        <td className="spec-label">{spec.label}</td>
                        <td className="spec-value">{spec.value}</td>
                      </tr>
                    ))}
                    <tr>
                      <td className="spec-label">Minimum Order</td>
                      <td className="spec-value">{product.minOrderQty} {product.unit}</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Availability</td>
                      <td className="spec-value">{product.inStock ? "In Stock" : "Out of Stock"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="reviews-section">
                <div className="reviews-overview">
                  <div className="overall-rating">
                    <div className="big-rating">{product.rating}</div>
                    <div className="stars-lg" style={{ fontSize: "28px" }}>
                      {"★".repeat(Math.floor(product.rating))}
                    </div>
                    <div style={{ color: "var(--text-gray)", fontSize: "14px" }}>
                      {product.reviewCount} verified reviews
                    </div>
                  </div>
                </div>
                <p style={{ color: "var(--text-gray)", fontSize: "14px" }}>
                  {product.reviewCount} customers have rated this product highly. Be the first to write a detailed review!
                </p>
                <button className="btn-primary" style={{ marginTop: "16px" }} id="write-review-btn">Write a Review</button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2 className="section-title">Related Products</h2>
            <div className="related-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      
    </div>
  );
}
