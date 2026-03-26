// Core data types and mock data for Thai-builder clone

export interface Product {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  brand: string;
  price: number;
  originalPrice?: number;
  unit: string;
  image: string;
  images: string[];
  description: string;
  specifications: { label: string; value: string }[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  badge?: string;
  minOrderQty: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  productCount: number;
  subcategories?: { name: string; slug: string }[];
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
}

// Categories
export const categories: Category[] = [
  {
    id: "1",
    name: "TMT Steel Bars",
    slug: "tmt-steel-bars",
    image: "/images/categories/tmt-steel.jpg",
    description: "High-strength TMT steel bars for construction",
    productCount: 46,
    subcategories: [
      { name: "Fe 500", slug: "fe-500" },
      { name: "Fe 550", slug: "fe-550" },
      { name: "Fe 600", slug: "fe-600" },
    ],
  },
  {
    id: "2",
    name: "Cement",
    slug: "cement",
    image: "/images/categories/cement.jpg",
    description: "Premium quality cement from top brands",
    productCount: 63,
    subcategories: [
      { name: "OPC Cement", slug: "opc-cement" },
      { name: "PPC Cement", slug: "ppc-cement" },
      { name: "PSC Cement", slug: "psc-cement" },
    ],
  },
  {
    id: "3",
    name: "Red Bricks",
    slug: "red-bricks",
    image: "/images/categories/red-bricks.jpg",
    description: "Durable red bricks for all construction needs",
    productCount: 26,
    subcategories: [
      { name: "Standard Bricks", slug: "standard-bricks" },
      { name: "Wire Cut Bricks", slug: "wire-cut-bricks" },
    ],
  },
  {
    id: "4",
    name: "Sand & Aggregates",
    slug: "sand-aggregates",
    image: "/images/categories/sand.jpg",
    description: "River sand, M-sand, and all types of aggregates",
    productCount: 6,
    subcategories: [
      { name: "Refined Sand", slug: "refined-sand" },
      { name: "Aggregates", slug: "aggregates" },
      { name: "M-Sand", slug: "m-sand" },
    ],
  },
  {
    id: "5",
    name: "AAC Blocks",
    slug: "aac-blocks",
    image: "/images/categories/aac-blocks.jpg",
    description: "Lightweight autoclaved aerated concrete blocks",
    productCount: 12,
  },
  {
    id: "6",
    name: "Roofing Sheets",
    slug: "roofing-sheets",
    image: "/images/categories/roofing.jpg",
    description: "Durable roofing sheets and accessories",
    productCount: 18,
  },
];

// Products
export const products: Product[] = [
  // Cement
  {
    id: "c1",
    name: "Ultratech Cement PPC 50 Kg Bag",
    slug: "ultratech-ppc-50kg",
    categorySlug: "cement",
    categoryName: "Cement",
    brand: "UltraTech",
    price: 420,
    originalPrice: 450,
    unit: "per bag",
    image: "/images/products/acc-CEMENT-315x315.png",
    images: ["/images/products/acc-CEMENT-315x315.png"],
    description:
      "Ultratech PPC Cement is ideal for general construction, plastering, and masonry work. It offers high durability and excellent strength.",
    specifications: [
      { label: "Type", value: "Portland Pozzolana Cement (PPC)" },
      { label: "Weight", value: "50 Kg" },
      { label: "Grade", value: "53 Grade" },
      { label: "Brand", value: "UltraTech" },
      { label: "Coverage", value: "Approx. 30-35 sqft per bag (plastering)" },
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 254,
    isBestSeller: true,
    isFeatured: true,
    badge: "Best Seller",
    minOrderQty: 10,
  },
  {
    id: "c2",
    name: "ACC Gold Cement PPC 50 Kg",
    slug: "acc-gold-ppc-50kg",
    categorySlug: "cement",
    categoryName: "Cement",
    brand: "ACC",
    price: 400,
    originalPrice: 430,
    unit: "per bag",
    image: "/images/products/b9-acc-concrete-315x315.jpg",
    images: ["/images/products/b9-acc-concrete-315x315.jpg"],
    description:
      "ACC Gold PPC Cement provides superior strength and durability for all types of construction work.",
    specifications: [
      { label: "Type", value: "Portland Pozzolana Cement (PPC)" },
      { label: "Weight", value: "50 Kg" },
      { label: "Brand", value: "ACC" },
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 189,
    isBestSeller: true,
    minOrderQty: 10,
  },
  {
    id: "c3",
    name: "Ramco Super Grade PPC Cement 50 Kg",
    slug: "ramco-super-ppc-50kg",
    categorySlug: "cement",
    categoryName: "Cement",
    brand: "Ramco",
    price: 390,
    unit: "per bag",
    image: "/images/products/b9-acc-ppc-315x315.jpg",
    images: ["/images/products/b9-acc-ppc-315x315.jpg"],
    description:
      "Ramco Super Grade PPC Cement is known for its consistent quality and workability.",
    specifications: [
      { label: "Type", value: "Portland Pozzolana Cement (PPC)" },
      { label: "Weight", value: "50 Kg" },
      { label: "Brand", value: "Ramco" },
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 143,
    minOrderQty: 10,
  },
  {
    id: "c4",
    name: "Dalmia OPC 43 Grade Cement 50 Kg",
    slug: "dalmia-opc-43-50kg",
    categorySlug: "cement",
    categoryName: "Cement",
    brand: "Dalmia",
    price: 410,
    originalPrice: 440,
    unit: "per bag",
    image: "/images/products/b9-ambuja-opc-315x315.jpg",
    images: ["/images/products/b9-ambuja-opc-315x315.jpg"],
    description:
      "Dalmia OPC 43 Grade Cement is suitable for all structural works where high strength is required.",
    specifications: [
      { label: "Type", value: "Ordinary Portland Cement (OPC)" },
      { label: "Grade", value: "43 Grade" },
      { label: "Weight", value: "50 Kg" },
      { label: "Brand", value: "Dalmia" },
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 98,
    minOrderQty: 10,
  },
  // TMT Steel Bars
  {
    id: "s1",
    name: "JSPL 12mm TMT Steel Bar (Fe 500D)",
    slug: "jspl-12mm-fe500d",
    categorySlug: "tmt-steel-bars",
    categoryName: "TMT Steel Bars",
    brand: "JSPL",
    price: 68500,
    unit: "per MT",
    image: "/images/products/b9-ambuja-ppc-315x315.jpg",
    images: ["/images/products/b9-ambuja-ppc-315x315.jpg"],
    description:
      "JSPL Fe 500D TMT bars offer superior strength and ductility, making them ideal for high-rise buildings and earthquake-prone areas.",
    specifications: [
      { label: "Diameter", value: "12mm" },
      { label: "Grade", value: "Fe 500D" },
      { label: "Brand", value: "JSPL" },
      { label: "Standard", value: "IS 1786:2008" },
      { label: "Length", value: "12 meters" },
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 321,
    isBestSeller: true,
    isFeatured: true,
    badge: "Top Rated",
    minOrderQty: 1,
  },
  {
    id: "s2",
    name: "Vizag 8mm TMT Steel Bar (Fe 500D)",
    slug: "vizag-8mm-fe500d",
    categorySlug: "tmt-steel-bars",
    categoryName: "TMT Steel Bars",
    brand: "Vizag Steel",
    price: 70000,
    originalPrice: 73000,
    unit: "per MT",
    image: "/images/products/b9-bangur-ppc-1-315x315.jpg",
    images: ["/images/products/b9-bangur-ppc-1-315x315.jpg"],
    description:
      "Vizag Steel TMT bars are known for high corrosion resistance and superior weldability.",
    specifications: [
      { label: "Diameter", value: "8mm" },
      { label: "Grade", value: "Fe 500D" },
      { label: "Brand", value: "Vizag Steel" },
      { label: "Standard", value: "IS 1786:2008" },
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 213,
    isBestSeller: true,
    minOrderQty: 1,
  },
  {
    id: "s3",
    name: "Tata Tiscon 16mm TMT Bar Fe 550D",
    slug: "tata-tiscon-16mm-fe550d",
    categorySlug: "tmt-steel-bars",
    categoryName: "TMT Steel Bars",
    brand: "Tata Tiscon",
    price: 72000,
    unit: "per MT",
    image: "/images/products/b9-birla-a1-opc-315x315.jpg",
    images: ["/images/products/b9-birla-a1-opc-315x315.jpg"],
    description:
      "Tata Tiscon Fe 550D bars are engineered for enhanced safety and durability in seismic zones.",
    specifications: [
      { label: "Diameter", value: "16mm" },
      { label: "Grade", value: "Fe 550D" },
      { label: "Brand", value: "Tata Tiscon" },
      { label: "Standard", value: "IS 1786:2008" },
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 178,
    isFeatured: true,
    minOrderQty: 1,
  },
  // Bricks
  {
    id: "b1",
    name: "Red Clay Bricks (Standard Size) 1000 Pcs",
    slug: "red-clay-bricks-1000",
    categorySlug: "red-bricks",
    categoryName: "Red Bricks",
    brand: "Local Kiln",
    price: 8500,
    originalPrice: 9200,
    unit: "per 1000 pcs",
    image: "/images/products/b9-nagarjuna-opc-315x315.jpg",
    images: ["/images/products/b9-nagarjuna-opc-315x315.jpg"],
    description:
      "High quality red clay bricks, machine-made for uniform size and superior strength.",
    specifications: [
      { label: "Size", value: "230mm x 110mm x 75mm" },
      { label: "Type", value: "First Class Bricks" },
      { label: "Compressive Strength", value: "> 75 kg/cm²" },
      { label: "Water Absorption", value: "< 20%" },
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 156,
    isBestSeller: true,
    minOrderQty: 1000,
  },
  {
    id: "b2",
    name: "Wire Cut Red Bricks 1000 Pcs",
    slug: "wire-cut-red-bricks-1000",
    categorySlug: "red-bricks",
    categoryName: "Red Bricks",
    brand: "Local Kiln",
    price: 9500,
    unit: "per 1000 pcs",
    image: "/images/products/acc-CEMENT-315x315.png",
    images: ["/images/products/acc-CEMENT-315x315.png"],
    description:
      "Wire cut bricks with a smooth texture and uniform shape. Ideal for exposed brick work.",
    specifications: [
      { label: "Size", value: "230mm x 110mm x 75mm" },
      { label: "Type", value: "Wire Cut" },
      { label: "Compressive Strength", value: "> 100 kg/cm²" },
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 89,
    minOrderQty: 1000,
  },
  // Sand
  {
    id: "sa1",
    name: "Refined / River Sand (1 Brass / 100 Cu.Ft)",
    slug: "refined-river-sand-1brass",
    categorySlug: "sand-aggregates",
    categoryName: "Sand & Aggregates",
    brand: "Direct from River",
    price: 15000,
    originalPrice: 16500,
    unit: "per brass",
    image: "/images/products/b9-acc-concrete-315x315.jpg",
    images: ["/images/products/b9-acc-concrete-315x315.jpg"],
    description:
      "Premium quality river sand, washed and free from silt and clay. Perfect for concrete, plastering, and brickwork.",
    specifications: [
      { label: "Type", value: "Refined River Sand" },
      { label: "Quantity", value: "1 Brass (100 cu.ft)" },
      { label: "Zone", value: "Zone II" },
      { label: "Usage", value: "Concrete, Plastering, Masonry" },
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
    isBestSeller: true,
    isFeatured: true,
    minOrderQty: 1,
  },
  {
    id: "sa2",
    name: "20mm Aggregate / Blue Metal (1 Brass)",
    slug: "20mm-aggregate-1brass",
    categorySlug: "sand-aggregates",
    categoryName: "Sand & Aggregates",
    brand: "Quarry Direct",
    price: 12000,
    unit: "per brass",
    image: "/images/products/b9-acc-ppc-315x315.jpg",
    images: ["/images/products/b9-acc-ppc-315x315.jpg"],
    description:
      "High quality 20mm blue metal aggregates used in concrete mix for foundations, slabs, and roads.",
    specifications: [
      { label: "Type", value: "Crushed Stone Aggregate" },
      { label: "Size", value: "20mm" },
      { label: "Quantity", value: "1 Brass" },
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 134,
    minOrderQty: 1,
  },
];

// Blog posts
export const blogs: Blog[] = [
  {
    id: "1",
    title: "Top 7 Mistakes While Buying Building Materials (Avoid Huge Losses)",
    slug: "top-7-mistakes-while-buying-building-materials",
    excerpt:
      "Avoid these common mistakes when purchasing construction materials and save lakhs on your project budget.",
    content: "",
    date: "2026-03-10",
    image: "/images/blogs/mistakes.jpg",
    readTime: "6 min read",
  },
  {
    id: "2",
    title: "Fake or Low-Quality Construction Materials: How to Identify",
    slug: "fake-or-low-quality-construction-materials",
    excerpt:
      "Learn how to spot fake cement, substandard TMT bars, and inferior bricks before they compromise your construction.",
    content: "",
    date: "2026-03-05",
    image: "/images/blogs/fake-materials.jpg",
    readTime: "8 min read",
  },
  {
    id: "3",
    title: "Slab Construction Materials Checklist: Don't Start Without Reading This",
    slug: "slab-construction-materials-checklist",
    excerpt:
      "A complete checklist of all materials required for a successful slab construction from concrete to steel bars.",
    content: "",
    date: "2026-02-28",
    image: "/images/blogs/slab-construction.jpg",
    readTime: "5 min read",
  },
  {
    id: "4",
    title: "Price Trends of Cement, Steel & Sand in Hyderabad – 2026 Market Report",
    slug: "price-trends-cement-steel-sand-hyderabad-2026",
    excerpt:
      "Latest price analysis of key construction materials in Hyderabad to help you plan your construction budget.",
    content: "",
    date: "2026-02-20",
    image: "/images/blogs/price-trends.jpg",
    readTime: "7 min read",
  },
];

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    location: "Hyderabad",
    rating: 5,
    text: "Excellent quality cement delivered right to my construction site. The prices are very competitive and the delivery was on time. Highly recommend Thai-builder!",
    avatar: "/images/avatars/avatar1.jpg",
  },
  {
    id: "2",
    name: "Suresh Reddy",
    location: "Secunderabad",
    rating: 5,
    text: "I ordered TMT bars and bricks for my house construction. The quality was exactly as described and the team was very professional. Will order again!",
    avatar: "/images/avatars/avatar2.jpg",
  },
  {
    id: "3",
    name: "Priya Sharma",
    location: "HITEC City",
    rating: 4,
    text: "Very satisfied with the service. The river sand was clean and of good quality. Fast delivery and genuine prices compared to local market rates.",
    avatar: "/images/avatars/avatar3.jpg",
  },
  {
    id: "4",
    name: "Venkat Rao",
    location: "Kukatpally",
    rating: 5,
    text: "Best place to buy construction materials in Hyderabad. Saved around ₹30,000 on cement purchase compared to local vendors. Great experience!",
    avatar: "/images/avatars/avatar4.jpg",
  },
];

// Helper to get product by slug
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

// Helper to get products by category slug
export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

// Helper to get category by slug
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

// Helper to get featured products
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

// Helper to get best sellers
export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller);
}
