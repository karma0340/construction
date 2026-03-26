"use client";

import { useState } from "react";
import Link from "next/link";

export default function CalculatorPage() {
  const [area, setArea] = useState(100);
  const [thickness, setThickness] = useState(4); // 4 inch or 9 inch bricks
  
  // Mock calculation
  const cementBags = Math.round(area * 0.4);
  const bricks = Math.round(area * 50);
  const sand = Math.round(area * 0.15);

  return (
    <div>
      <div className="blogs-hero">
        <div className="container">
          <h1>Material Calculator</h1>
          <p>Estimate the quantity of cement, bricks, and sand required for your construction</p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Calculator</span>
          </nav>
        </div>
      </div>

      <div className="container" style={{ padding: "80px 16px" }}>
        <div className="calculator-layout" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>
          {/* Inputs */}
          <div className="calculator-form" style={{ background: 'var(--bg-light)', padding: '32px', borderRadius: '16px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px' }}>Project Details</h2>
            <div style={{ display: 'grid', gap: '20px' }}>
              <div className="form-group">
                <label htmlFor="wall-area">Total Wall Area (Sq.Ft.) *</label>
                <input 
                  type="number" 
                  id="wall-area" 
                  value={area} 
                  onChange={(e) => setArea(Number(e.target.value))}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} 
                />
              </div>
              <div className="form-group">
                <label htmlFor="brick-thickness">Wall Thickness (Inches)</label>
                <select 
                  id="brick-thickness" 
                  value={thickness} 
                  onChange={(e) => setThickness(Number(e.target.value))}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                >
                  <option value={4}>4 Inch Single Brick</option>
                  <option value={9}>9 Inch Double Brick</option>
                </select>
              </div>
              <div style={{ color: 'var(--text-gray)', fontSize: '14px', marginTop: '12px' }}>
                * Calculations are approximate and for estimating purposes only.
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calculator-results">
            <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px' }}>Estimated Materials</h2>
            <div style={{ display: 'grid', gap: '16px' }}>
              {[
                { name: 'Cement', qty: cementBags, unit: 'Bags (50kg)', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>, slug: 'cement' },
                { name: 'Red Bricks', qty: bricks, unit: 'Pcs', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"></path></svg>, slug: 'red-bricks' },
                { name: 'River Sand', qty: sand, unit: 'Brass', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>, slug: 'sand-aggregates' }
              ].map(item => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', border: '1px solid #eee', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: 700 }}>{item.name}</div>
                      <div style={{ color: 'var(--text-gray)', fontSize: '14px' }}>{item.unit}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--primary)' }}>{item.qty}</div>
                    <Link href={`/category/${item.slug}`} style={{ fontSize: '12px', color: 'var(--secondary)', textDecoration: 'underline' }}>Shop Now →</Link>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '32px', padding: '24px', background: 'var(--secondary)', color: 'white', borderRadius: '12px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Need an Official Quote?</h3>
              <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '16px' }}>Send your requirements on WhatsApp for bulk discounts on these quantities.</p>
              <a href="https://wa.me/919876543210" className="btn-primary" style={{ display: 'inline-block', padding: '10px 20px', background: 'white', color: 'var(--secondary)', fontWeight: 700 }}>Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
