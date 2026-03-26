"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const router = useRouter();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const discount = couponApplied ? Math.round(totalPrice * 0.05) : 0;
  const deliveryCharge = totalPrice >= 5000 ? 0 : 500;
  const finalTotal = totalPrice - discount + deliveryCharge;

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "BUILDERS10" || coupon.toUpperCase() === "FIRST10") {
      setCouponApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div>
          <div className="empty-icon"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg></div>
          <h1>Your Cart is Empty</h1>
          <p>Add construction materials to get started</p>
          <Link href="/" className="btn-primary" id="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
        
      </div>
    );
  }

  return (
    <div>
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Shopping Cart</span>
          </nav>
        </div>
      </div>

      <div className="container" style={{ padding: "32px 16px" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "var(--secondary)", marginBottom: "24px" }}>
          Shopping Cart <span style={{ fontSize: "16px", fontWeight: 400, color: "var(--text-gray)" }}>({items.length} items)</span>
        </h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.product.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.product.image} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "8px" }} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-brand">{item.product.brand}</div>
                  <h3 className="cart-item-name">{item.product.name}</h3>
                  <div className="cart-item-price">₹{item.product.price.toLocaleString("en-IN")} / {item.product.unit}</div>
                  {item.product.inStock && <span className="in-stock-sm">✓ In Stock</span>}
                </div>
                <div className="cart-item-actions">
                  <div className="qty-control-sm">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} aria-label="Decrease">−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} aria-label="Increase">+</button>
                  </div>
                  <div className="cart-item-total">₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</div>
                  <button className="remove-btn" onClick={() => removeItem(item.product.id)} aria-label="Remove item">Remove</button>
                </div>
              </div>
            ))}

            <div className="cart-controls">
              <Link href="/" className="btn-outline">← Continue Shopping</Link>
              <button className="btn-outline" onClick={clearCart} id="clear-cart-btn">Clear Cart</button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({items.length} items)</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>
              {couponApplied && (
                <div className="summary-row discount">
                  <span>Coupon Discount (5%)</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className={deliveryCharge === 0 ? "free" : ""}>
                  {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge.toLocaleString("en-IN")}`}
                </span>
              </div>
              {totalPrice < 5000 && (
                <div className="free-delivery-alert">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px', verticalAlign: 'middle', display: 'inline-block'}}><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  Add ₹{(5000 - totalPrice).toLocaleString("en-IN")} more for Free Delivery!
                </div>
              )}
            </div>

            {/* Coupon */}
            <div className="coupon-section">
              <h4>Have a Coupon?</h4>
              <div className="coupon-input">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  disabled={couponApplied}
                  id="coupon-input"
                  aria-label="Coupon code"
                />
                <button onClick={handleApplyCoupon} disabled={couponApplied} id="apply-coupon-btn">
                  {couponApplied ? "✓ Applied" : "Apply"}
                </button>
              </div>
              {couponApplied && <p className="coupon-success">Coupon applied! You saved ₹{discount.toLocaleString("en-IN")}</p>}
              <p className="coupon-hint">Try: BUILDERS10 or FIRST10</p>
            </div>

            <div className="total-row">
              <span>Total Amount</span>
              <span>₹{finalTotal.toLocaleString("en-IN")}</span>
            </div>
            <p className="tax-note">Inclusive of all taxes</p>

            <Link href="/checkout" className="checkout-btn" id="proceed-checkout-btn">
              Proceed to Checkout →
            </Link>
            <div className="secure-payment">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle', display: 'inline-block'}}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Secure Payments | UPI, Card, Net Banking, EMI
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
}
