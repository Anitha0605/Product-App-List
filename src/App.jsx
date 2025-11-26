
import React, { useState } from 'react';
import ProductList from './ProductList';
import './index.css';

const productsData = [
  { id: 1, name: "📱Phone ", category: "Electronics", price: 299, rating: 4.2 },
  { id: 2, name: "👕Shirt ", category: "Clothing", price: 49, rating: 4.8 },
  { id: 3, name: "📚Book ", category: "Books", price: 19, rating: 4.5 },
  { id: 4, name: "💻Laptop ", category: "Electronics", price: 1099, rating: 4.7 },
  { id: 5, name: "👖Jeans ", category: "Clothing", price: 69, rating: 4.1 },
];

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('price');

  return (
    <div className="container">
      <h1>🛍️Product Listing</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="price">Sort by Price</option>
          <option value="rating">Sort by Rating</option>
        </select>
      </div>
      <ProductList
        products={productsData}
        search={search}
        category={category}
        sortBy={sortBy}
      />
    </div>
  );
}
export default App;
