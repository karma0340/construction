import Link from 'next/link';
import { ReactNode } from 'react';
import './admin.css';

export const metadata = {
  title: 'Admin Dashboard | Thai-builder',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <div className="admin-logo">Thai-builder Admin</div>
        <nav className="admin-nav">
          <Link href="/admin" className="admin-nav-link">Dashboard</Link>
          <Link href="/admin/products" className="admin-nav-link">Products</Link>
          <Link href="/admin/orders" className="admin-nav-link">Orders</Link>
          <Link href="/" className="admin-nav-link" style={{ marginTop: 'auto', background: 'rgba(0,0,0,0.2)' }}>← Back to Store</Link>
        </nav>
      </aside>
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}
