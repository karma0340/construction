"use client";

import Link from "next/link";

const orders = [
  { id: "ORD-9482", date: "Mar 20, 2026", total: "₹42,500", status: "Delivered", icon: "🏗️" },
  { id: "ORD-8391", date: "Feb 15, 2026", total: "₹18,200", status: "Cancelled", icon: "🧱" },
];

export default function AccountPage() {
  return (
    <div className="account-layout">
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>My Account</span>
          </nav>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="account-sidebar">
            <div className="user-profile-card">
              <div className="user-avatar-large">JD</div>
              <div className="user-info">
                <h3>John Doe</h3>
                <p>john.doe@example.com</p>
                <span className="user-status-badge">Elite Member</span>
              </div>
            </div>
            
            <nav className="account-nav-list">
              <Link href="/account" className="active">Dashboard Overview</Link>
              <Link href="/account/orders">My Orders</Link>
              <Link href="/wishlist">My Wishlist</Link>
              <Link href="/account/addresses">Saved Addresses</Link>
              <Link href="/account/settings">Profile Settings</Link>
              <button className="logout-btn">Log Out</button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="account-main">
            <div className="account-dashboard-grid">
              {/* Stat Cards */}
              <div className="account-stat-card">
                <div className="stat-icon-wrap bg-blue-50 text-blue-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </div>
                <div className="stat-data">
                  <span className="stat-value">12</span>
                  <span className="stat-label">Total Orders</span>
                </div>
              </div>

              <div className="account-stat-card">
                <div className="stat-icon-wrap bg-orange-50 text-orange-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </div>
                <div className="stat-data">
                  <span className="stat-value">8</span>
                  <span className="stat-label">Wishlist Items</span>
                </div>
              </div>

              <div className="account-stat-card">
                <div className="stat-icon-wrap bg-green-50 text-green-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0 1 18 0z"></path><circle cx="11" cy="10" r="3"></circle></svg>
                </div>
                <div className="stat-data">
                  <span className="stat-value">2</span>
                  <span className="stat-label">Saved Addresses</span>
                </div>
              </div>
            </div>

            <div className="recent-orders-section mt-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">Recent Orders</h2>
                <Link href="/account/orders" className="text-sm font-semibold text-primary hover:underline">View All</Link>
              </div>
              
              <div className="orders-table-container">
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="font-bold text-slate-700">{order.id}</td>
                        <td className="text-slate-500">{order.date}</td>
                        <td className="font-bold text-primary">{order.total}</td>
                        <td>
                          <span className={`status-pill ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <Link href={`/account/orders/${order.id}`} className="view-order-link">View Details</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>

      <style jsx>{`
        .account-layout { background: #f8fafc; min-height: 100vh; }
        .breadcrumb-bar { background: white; border-bottom: 1px solid #e2e8f0; padding: 12px 0; }
        .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #64748b; }
        .breadcrumb a { color: var(--primary); font-weight: 500; }
        
        .account-sidebar { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; height: fit-content; position: sticky; top: 100px; }
        .user-profile-card { text-align: center; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid #f1f5f9; }
        .user-avatar-large { width: 72px; height: 72px; background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 700; margin: 0 auto 16px; }
        .user-info h3 { font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
        .user-info p { font-size: 14px; color: #64748b; margin-bottom: 12px; }
        .user-status-badge { background: #fef3c7; color: #92400e; font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 20px; text-transform: uppercase; }
        
        .account-nav-list { display: flex; flex-direction: column; gap: 4px; }
        .account-nav-list a, .account-nav-list button { padding: 12px 16px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; color: #475569; transition: all 0.2s; border: none; background: none; text-align: left; cursor: pointer; display: block; width: 100%; }
        .account-nav-list a:hover { background: #f1f5f9; color: var(--primary); }
        .account-nav-list a.active { background: #fef0e6; color: var(--primary); }
        .logout-btn { color: #ef4444 !important; margin-top: 12px; border-top: 1px solid #f1f5f9 !important; border-radius: 0 !important; }
        .logout-btn:hover { background: #fef2f2 !important; }
        
        .account-dashboard-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .account-stat-card { background: white; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0; display: flex; align-items: center; gap: 16px; transition: transform 0.2s; }
        .account-stat-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        .stat-icon-wrap { width: 48px; height: 48px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .stat-value { display: block; font-size: 24px; font-weight: 800; color: #1e293b; line-height: 1; }
        .stat-label { font-size: 14px; color: #64748b; font-weight: 500; }
        
        .orders-table-container { background: white; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
        .orders-table { width: 100%; border-collapse: collapse; text-align: left; }
        .orders-table th { padding: 16px 24px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-size: 13px; font-weight: 700; color: #64748b; text-transform: uppercase; }
        .orders-table td { padding: 20px 24px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
        .orders-table tr:last-child td { border-bottom: none; }
        
        .status-pill { padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: uppercase; }
        .status-pill.delivered { background: #dcfce7; color: #16a34a; }
        .status-pill.cancelled { background: #fee2e2; color: #ef4444; }
        .view-order-link { color: var(--primary); font-weight: 700; text-decoration: none; font-size: 13px; }
        .view-order-link:hover { text-decoration: underline; }

        @media (max-width: 1024px) {
          .account-dashboard-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .account-dashboard-grid { grid-template-columns: 1fr; }
          .orders-table th:nth-child(3), .orders-table td:nth-child(3) { display: none; }
        }
      `}</style>
    </div>
  );
}
