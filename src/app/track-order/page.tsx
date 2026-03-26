import Link from "next/link";

export const metadata = {
  title: "Track Your Order | Thai-builder",
  description: "Track your construction material delivery in real-time.",
};

export default function TrackOrderPage() {
  return (
    <div>
      <div className="blogs-hero">
        <div className="container">
          <h1>Track Your Order</h1>
          <p>Enter your order ID and phone number to get real-time delivery updates</p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Track Order</span>
          </nav>
        </div>
      </div>

      <div className="container" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ marginBottom: '32px' }}>
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto' }}>
              <rect x="1" y="3" width="15" height="13"></rect>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}>Check Delivery Status</h2>
          <p style={{ color: 'var(--text-gray)', marginBottom: '32px' }}>
            Your order ID was sent to your registered phone number via SMS.
          </p>

          <form style={{ display: 'grid', gap: '20px', textAlign: 'left' }}>
            <div className="form-group">
              <label htmlFor="order-id">Order ID *</label>
              <input type="text" id="order-id" placeholder="e.g. B9-123456" required 
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input type="tel" id="phone" placeholder="+91 98765 43210" required 
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px' }}>
              Track My Order →
            </button>
          </form>

          <div style={{ marginTop: '48px', padding: '24px', background: 'var(--bg-light)', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>Need assistance?</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-gray)' }}>
              Call our support team at <a href="tel:+919876543210" style={{ color: 'var(--primary)', fontWeight: 600 }}>+91 98765 43210</a> if you face any issues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
