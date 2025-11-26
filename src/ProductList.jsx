import React from 'react';

function ProductList({ products, search, category, sortBy }) {
  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
    && (category === 'All' || p.category === category)
  );

  filtered.sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    else return b.rating - a.rating;
  });

  return (
    <div className="product-list">
      {filtered.length > 0 ? (
        filtered.map(product => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
            <p>Rating: {product.rating}</p>
          </div>
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}

export default ProductList;
