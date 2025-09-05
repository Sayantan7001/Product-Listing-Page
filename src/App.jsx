import { useState } from "react";

// ✅ Dummy Product Data
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 750, rating: 4.5 },
  { id: 2, name: "Headphones", category: "Electronics", price: 120, rating: 4.2 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 25, rating: 4.0 },
  { id: 4, name: "Shoes", category: "Clothing", price: 60, rating: 4.3 },
  { id: 5, name: "Coffee Maker", category: "Home", price: 100, rating: 4.7 },
  { id: 6, name: "Smartphone", category: "Electronics", price: 900, rating: 4.6 },
  { id: 7, name: "Blender", category: "Home", price: 80, rating: 4.1 },
];

export default function App() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState("");

  // 🔹 Filtering
  let filteredProducts = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.price <= maxPrice
  );

  // 🔹 Sorting
  if (sortBy === "priceLowHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHighLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "ratingHighLow") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="container">
      <h1>🛍️ Product Listing</h1>

      {/* Filters */}
      <div className="filters">
        {/* Category Filter */}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Home">Home</option>
        </select>

        {/* Price Filter */}
        <div>
          <input
            type="range"
            min="0"
            max="1000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
          <span> Max Price: ${maxPrice}</span>
        </div>

        {/* Sorting */}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="priceLowHigh">Price: Low → High</option>
          <option value="priceHighLow">Price: High → Low</option>
          <option value="ratingHighLow">Rating: High → Low</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div key={p.id} className="product-card">
              <h2>{p.name}</h2>
              <p>Category: {p.category}</p>
              <p>💲 {p.price}</p>
              <p>⭐ {p.rating}</p>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}
