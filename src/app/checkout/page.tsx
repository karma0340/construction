"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    firstName: "", lastName: "", phone: "", email: "",
    address: "", city: "Hyderabad", state: "Telangana", pincode: "",
    paymentMethod: "upi",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => `B9-${Date.now().toString().slice(-6)}`);

  const deliveryCharge = totalPrice >= 5000 ? 0 : 500;
  const finalTotal = totalPrice + deliveryCharge;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-card">
          <div className="success-icon"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div>
          <h1>Order Placed Successfully!</h1>
          <p>Your order <strong>#{orderId}</strong> has been confirmed.</p>
          <p>We&apos;ll deliver to <strong>{form.address}, {form.city}</strong></p>
          <p className="delivery-time">Expected Delivery: <strong>1-2 business days</strong></p>
          <div className="success-actions">
            <Link href="/" className="btn-primary" id="back-home-btn">Continue Shopping</Link>
            <Link href="/track-order" className="btn-outline" id="track-order-btn">Track Order</Link>
          </div>
        </div>
        
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <div style={{ fontSize: "64px" }}><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg></div>
        <h1 style={{ fontSize: "24px", margin: "16px 0 8px", color: "var(--secondary)" }}>Your cart is empty</h1>
        <Link href="/" style={{ color: "var(--primary)" }}>Start Shopping →</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="container" style={{ padding: "32px 16px" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "var(--secondary)", marginBottom: "8px" }}>Checkout</h1>

        {/* Progress Steps */}
        <div className="steps">
          {[{ n: 1, label: "Delivery Address" }, { n: 2, label: "Payment" }, { n: 3, label: "Review" }].map((s) => (
            <div key={s.n} className={`step ${step >= s.n ? "active" : ""} ${step === s.n ? "current" : ""}`}>
              <div className="step-num">{step > s.n ? "✓" : s.n}</div>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          {/* Form */}
          <div className="checkout-form">
            {step === 1 && (
              <div className="form-section">
                <h2>Delivery Address</h2>
                <div className="form-grid">
                  {[
                    { name: "firstName", label: "First Name *", type: "text" },
                    { name: "lastName", label: "Last Name *", type: "text" },
                    { name: "phone", label: "Phone Number *", type: "tel" },
                    { name: "email", label: "Email Address", type: "email" },
                  ].map((f) => (
                    <div key={f.name} className="form-group">
                      <label htmlFor={f.name}>{f.label}</label>
                      <input
                        type={f.type}
                        id={f.name}
                        name={f.name}
                        value={form[f.name as keyof typeof form]}
                        onChange={handleChange}
                        placeholder={f.label.replace(" *", "")}
                      />
                    </div>
                  ))}
                  <div className="form-group full-width">
                    <label htmlFor="address">Delivery Address *</label>
                    <textarea
                      id="address"
                      name="address"
                      rows={3}
                      value={form.address}
                      onChange={handleChange as any}
                      placeholder="House No., Street, Area, Landmark"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input type="text" id="city" name="city" value={form.city} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pincode">Pincode *</label>
                    <input type="text" id="pincode" name="pincode" value={form.pincode} onChange={handleChange} placeholder="500001" maxLength={6} />
                  </div>
                </div>
                <button className="next-btn" onClick={() => setStep(2)} id="proceed-to-payment-btn">
                  Proceed to Payment →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <h2>Payment Method</h2>
                <div className="payment-options">
                  {[
                    { id: "upi", label: "UPI Payment", sub: "GPay, PhonePe, Paytm, BHIM", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg> },
                    { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg> },
                    { id: "netbanking", label: "Net Banking", sub: "All major banks supported", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"></path><path d="M3 10h18"></path><path d="M5 6l7-3 7 3"></path><path d="M4 10v11"></path><path d="M20 10v11"></path><path d="M8 14v3"></path><path d="M12 14v3"></path><path d="M16 14v3"></path></svg> },
                    { id: "cod", label: "Cash on Delivery", sub: "Pay when materials arrive", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg> },
                    { id: "emi", label: "EMI", sub: "0% EMI on orders above ₹20,000", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> },
                  ].map((p) => (
                    <label key={p.id} className={`payment-option ${form.paymentMethod === p.id ? "selected" : ""}`} htmlFor={`pay-${p.id}`}>
                      <input
                        type="radio"
                        id={`pay-${p.id}`}
                        name="paymentMethod"
                        value={p.id}
                        checked={form.paymentMethod === p.id}
                        onChange={handleChange}
                      />
                      <span className="pay-icon">{p.icon}</span>
                      <div>
                        <div className="pay-label">{p.label}</div>
                        <div className="pay-sub">{p.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="step-btns">
                  <button className="back-btn" onClick={() => setStep(1)}>← Back</button>
                  <button className="next-btn" onClick={() => setStep(3)} id="proceed-review-btn">Review Order →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-section">
                <h2>Review Order</h2>
                <div className="review-address">
                  <h3>Delivering to:</h3>
                  <p>{form.firstName} {form.lastName} | {form.phone}</p>
                  <p>{form.address}, {form.city} – {form.pincode}</p>
                </div>
                <div className="review-items">
                  {items.map((item) => (
                    <div key={item.product.id} className="review-item">
                      <img src={item.product.image} alt={item.product.name} style={{ width: "40px", height: "40px", objectFit: "contain" }} />
                      <div className="review-item-info">
                        <div className="review-item-name">{item.product.name}</div>
                        <div className="review-item-qty">Qty: {item.quantity} × ₹{item.product.price.toLocaleString("en-IN")}</div>
                      </div>
                      <div className="review-item-price">₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</div>
                    </div>
                  ))}
                </div>
                <div className="step-btns">
                  <button className="back-btn" onClick={() => setStep(2)}>← Back</button>
                  <button className="place-order-btn" onClick={handlePlaceOrder} id="place-order-btn">
                    Place Order – ₹{finalTotal.toLocaleString("en-IN")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            {items.map((item) => (
              <div key={item.product.id} className="summary-item">
                <span className="s-name">{item.product.name.substring(0, 30)}...</span>
                <span className="s-price">₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div className="summary-divider" />
            <div className="summary-item">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
            <div className="summary-item">
              <span>Delivery</span>
              <span className={deliveryCharge === 0 ? "free-text" : ""}>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
}
