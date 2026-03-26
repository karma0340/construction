import { products } from "@/lib/data";

export default function AdminProducts() {
  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Product Inventory</h1>
        <button className="admin-btn">+ Add New Product</button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Stock Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover', border: '1px solid #eee' }} />
                  <strong>{product.name}</strong>
                </td>
                <td>{product.categoryName}</td>
                <td>{product.brand}</td>
                <td>₹{product.price.toLocaleString('en-IN')}</td>
                <td>
                  <span className={product.inStock ? "admin-badge-green" : "admin-badge-red"}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </td>
                <td>
                  <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
