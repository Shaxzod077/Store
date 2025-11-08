
import React from "react";

function ProductCard({ p }) {
  return (
    <div className="card">
      <div className="card-img"><img src={p.image} alt="" /></div>
      <div className="card-body">
        <h3 className="card-title">{p.title}</h3>
        <div className="card-meta">
          <span className="price">${p.price}</span>
          <span className="rating">⭐ {p.rating}</span>
        </div>
        <div className="category">{p.category}</div>
      </div>
    </div>
  );
}

export default function ProductList({ products }) {
  if (products.length === 0) return <p>No products match filters.</p>;
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}