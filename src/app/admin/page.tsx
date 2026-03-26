import { products } from "@/lib/data";

export default function AdminDashboard() {
  const totalProducts = products.length;
  const totalValue = products.reduce((acc, p) => acc + (p.price * 10), 0); // Mock value

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Dashboard Overview</h1>
        <button className="admin-btn">Download Report</button>
      </div>

      <div className="admin-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ marginBottom: '12px', color: 'var(--primary)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          </div>
          <div className="admin-stat-value">₹{totalValue.toLocaleString('en-IN')}</div>
          <div className="admin-stat-label">Total Inventory Value</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ marginBottom: '12px', color: '#10b981' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </div>
          <div className="admin-stat-value">{totalProducts}</div>
          <div className="admin-stat-label">Active Products</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ marginBottom: '12px', color: '#3b82f6' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          </div>
          <div className="admin-stat-value">12</div>
          <div className="admin-stat-label">Pending Orders</div>
        </div>
      </div>

      <div className="admin-header" style={{ marginTop: '48px' }}>
        <h2 className="admin-title" style={{ fontSize: '20px' }}>Recent Orders</h2>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: "B9-123456", customer: "John Doe", date: "Today, 10:45 AM", total: 45000, status: "Pending" },
              { id: "B9-123455", customer: "Ramesh Reddy", date: "Yesterday, 4:20 PM", total: 12500, status: "Shipped" },
              { id: "B9-123454", customer: "Suresh Kumar", date: "Yesterday, 1:15 PM", total: 8500, status: "Delivered" }
            ].map(order => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>₹{order.total.toLocaleString("en-IN")}</td>
                <td>
                  <span className={order.status === "Delivered" ? "admin-badge-green" : "admin-badge-red"} style={order.status === "Pending" ? { background: '#fef3c7', color: '#d97706' } : {}}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
