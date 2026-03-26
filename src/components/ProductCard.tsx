"use client";

import Link from "next/link";
import { Product } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    addItem(product, product.minOrderQty || 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      {/* Badges */}
      <div className="card-badges">
        {product.badge && <span className="badge badge-orange">{product.badge}</span>}
        {discount && <span className="badge badge-green">-{discount}%</span>}
      </div>

      {/* Image */}
      <Link href={`/product/${product.slug}`} className="card-image-link" aria-label={product.name}>
        <div className="card-image">
          <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "16px", background: "white" }} />
        </div>
      </Link>

      {/* Content */}
      <div className="card-body">
        <div className="card-brand">{product.brand}</div>
        <Link href={`/product/${product.slug}`} className="card-title-link">
          <h3 className="card-title">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="card-rating">
          <span className="stars">
            {"★".repeat(Math.floor(product.rating))}
            {product.rating % 1 ? "☆" : ""}
          </span>
          <span className="rating-num">{product.rating}</span>
          <span className="review-count">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="card-price">
          <span className="price">₹{product.price.toLocaleString("en-IN")}</span>
          {product.originalPrice && (
            <span className="original-price">₹{product.originalPrice.toLocaleString("en-IN")}</span>
          )}
          <span className="unit">/{product.unit}</span>
        </div>
        
        {product.minOrderQty > 1 && (
          <div className="min-order">Min. Order: {product.minOrderQty} {product.unit.includes("bag") ? "bags" : "units"}</div>
        )}

        {/* Stock */}
        <div className="card-stock">
          {product.inStock ? (
            <span className="in-stock">✓ In Stock</span>
          ) : (
            <span className="out-of-stock">✗ Out of Stock</span>
          )}
          <span className="delivery-tag">🚚 Free Delivery</span>
        </div>

        {/* Actions */}
        <div className="card-actions">
          <button
            className={`add-to-cart-btn ${added ? "added" : ""}`}
            onClick={handleAddToCart}
            disabled={!product.inStock}
            id={`add-cart-${product.id}`}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? "✓ Added!" : "Add to Cart"}
          </button>
          <Link href={`/product/${product.slug}`} className="view-btn" aria-label={`View ${product.name}`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
          </Link>
        </div>
      </div>

      
    </div>
  );
}
