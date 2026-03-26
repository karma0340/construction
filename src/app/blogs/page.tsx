import Link from "next/link";
import { blogs } from "@/lib/data";

export const metadata = {
  title: "Blog & Buying Guide | Thai-builder",
  description: "Expert articles on buying construction materials, price trends, and construction tips for Hyderabad builders.",
};

export default function BlogsPage() {
  return (
    <div>
      {/* Header */}
      <div className="blogs-hero">
        <div className="container">
          <h1>Blog &amp; Buying Guide</h1>
          <p>Expert advice on construction materials, price trends, and buying tips for your project</p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Blog</span>
          </nav>
        </div>
      </div>

      <div className="container" style={{ padding: "48px 16px" }}>
        <div className="blogs-layout">
          {/* Articles */}
          <div className="blogs-main">
            <div className="blogs-list">
              {blogs.map((blog, i) => (
                <article key={blog.id} className="blog-list-card">
                  <div className="blog-list-image">
                    <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {i === 0 && <div className="blog-featured-tag">Featured</div>}
                  </div>
                  <div className="blog-list-body">
                    <div className="blog-list-meta">
                      <span className="badge badge-orange">{blog.readTime}</span>
                      <span className="blog-date">
                        {new Date(blog.date).toLocaleDateString("en-IN", {
                          day: "numeric", month: "long", year: "numeric",
                        })}
                      </span>
                    </div>
                    <h2 className="blog-list-title">{blog.title}</h2>
                    <p className="blog-list-excerpt">{blog.excerpt}</p>
                    <Link href={`/blog/${blog.slug}`} className="blog-read-link" id={`read-blog-${blog.id}`}>
                      Read Full Article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="blogs-sidebar">
            <div className="sidebar-widget">
              <h3>Popular Topics</h3>
              <div className="topic-tags">
                {["Cement", "TMT Steel", "Red Bricks", "River Sand", "Price Guide", "Construction Tips", "Quality Check"].map((t) => (
                  <span key={t} className="topic-tag">{t}</span>
                ))}
              </div>
            </div>
            <div className="sidebar-widget">
              <h3>Need Help Buying?</h3>
              <p>Talk to our construction material expert for free advice.</p>
              <a href="tel:+919876543210" className="btn-primary" style={{ marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                Call Expert
              </a>
            </div>
            <div className="sidebar-widget">
              <h3>Recent Articles</h3>
              {blogs.slice(0, 3).map((b) => (
                <Link key={b.id} href={`/blog/${b.slug}`} className="recent-article">
                  <div className="recent-image-thumb" style={{ width: '50px', height: '50px', borderRadius: '4px', overflow: 'hidden' }}>
                    <img src={b.image} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <div className="recent-title">{b.title.substring(0, 50)}...</div>
                    <div className="recent-date">{b.readTime}</div>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>

      
    </div>
  );
}
