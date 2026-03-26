"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

import { products } from "@/lib/data";

// Mock data for initial wishlist
const initialWishlist = [
  products.find(p => p.id === "c1")!,
  products.find(p => p.id === "s1")!,
].filter(Boolean);

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);
  const { addItem } = useCart();

  const handleRemove = (id: string) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  const handleAddToCart = (item: any) => {
    addItem(item, item.minOrderQty || 1);
  };

  return (
    <div className="wishlist-layout">
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>My Wishlist</span>
          </nav>
        </div>
      </div>

      <div className="container py-12">
        <div className="wishlist-header">
          <h1 className="text-3xl font-extrabold text-slate-800">My Wishlist</h1>
          <p className="text-slate-500 mt-2">You have {wishlist.length} item(s) saved in your wishlist.</p>
        </div>

        {wishlist.length > 0 ? (
          <div className="wishlist-grid mt-10">
            {wishlist.map((item) => (
              <div key={item.id} className="wishlist-item-card">
                <button 
                  className="remove-wishlist-btn" 
                  onClick={() => handleRemove(item.id)}
                  aria-label="Remove from wishlist"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
                
                <div className="wishlist-card-image">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain p-4" />
                </div>
                
                <div className="wishlist-card-body">
                  <span className="brand-tag">{item.brand}</span>
                  <h3 className="item-name">{item.name}</h3>
                  
                  <div className="item-rating">
                    <span className="text-yellow-400">★★★★★</span>
                    <span className="ml-1 text-sm font-bold">{item.rating}</span>
                  </div>
                  
                  <div className="item-price-row">
                    <span className="item-price">₹{item.price}</span>
                    <span className="item-original-price">₹{item.originalPrice}</span>
                  </div>
                  
                  <button 
                    className="wishlist-add-cart-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-wishlist text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
            <div className="text-7xl mb-6">🏜️</div>
            <h2 className="text-2xl font-bold text-slate-800">Your wishlist is empty</h2>
            <p className="text-slate-500 mt-2 mb-8">Looks like you haven't added anything to your wishlist yet.</p>
            <Link href="/" className="continue-shopping-btn">Explore Products</Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .wishlist-layout { background: #f8fafc; min-height: 100vh; }
        .breadcrumb-bar { background: white; border-bottom: 1px solid #e2e8f0; padding: 12px 0; }
        .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #64748b; }
        .breadcrumb a { color: var(--primary); font-weight: 500; }
        
        .wishlist-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        
        .wishlist-item-card { background: white; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; position: relative; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .wishlist-item-card:hover { transform: translateY(-5px); box-shadow: 0 12px 24px rgba(0,0,0,0.08); }
        
        .remove-wishlist-btn { position: absolute; top: 12px; right: 12px; width: 32px; height: 32px; background: white; border: 1px solid #f1f5f9; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #94a3b8; cursor: pointer; transition: all 0.2s; z-index: 10; }
        .remove-wishlist-btn:hover { background: #fee2e2; color: #ef4444; border-color: #fca5a5; }
        
        .wishlist-card-image { height: 160px; background: linear-gradient(135deg, #f0f4f8 0%, #e1e7ec 100%); display: flex; align-items: center; justify-content: center; }
        
        .wishlist-card-body { padding: 20px; }
        .brand-tag { font-size: 11px; font-weight: 800; color: var(--primary); text-transform: uppercase; letter-spacing: 0.5px; }
        .item-name { font-size: 16px; font-weight: 700; color: #1e293b; margin: 4px 0 8px; line-height: 1.4; height: 44px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        
        .item-price-row { display: flex; align-items: baseline; gap: 8px; margin: 12px 0 20px; }
        .item-price { font-size: 20px; font-weight: 800; color: var(--primary); }
        .item-original-price { font-size: 14px; color: #94a3b8; text-decoration: line-through; }
        
        .wishlist-add-cart-btn { width: 100%; padding: 12px; background: var(--secondary); color: white; border: none; border-radius: 8px; font-weight: 700; font-size: 14px; cursor: pointer; transition: all 0.2s; }
        .wishlist-add-cart-btn:hover { background: var(--secondary-light); }
        
        .continue-shopping-btn { display: inline-block; padding: 14px 32px; background: var(--primary); color: white; border-radius: 10px; font-weight: 700; text-decoration: none; transition: all 0.2s; }
        .continue-shopping-btn:hover { background: var(--primary-dark); transform: scale(1.05); }

        @media (max-width: 1024px) {
          .wishlist-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
          .wishlist-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .wishlist-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
