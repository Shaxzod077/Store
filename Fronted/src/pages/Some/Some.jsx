import React from "react";
import "./Some.css";

const sampleProducts = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  title: `Mahsulot nomi ${i + 1}`,
  price: (Math.floor(Math.random() * 90000) + 10000).toLocaleString(),
  oldPrice: Math.random() > 0.5 ? (Math.floor(Math.random() * 100000) + 10000).toLocaleString() : null,
  installment: `${(Math.floor(Math.random() * 5000) + 500).toLocaleString()} so'm/oyiga`,
  rating: (Math.random() * 1.5 + 3.5).toFixed(1),
  reviews: Math.floor(Math.random() * 3000),
  image: `https://picsum.photos/seed/prod${i + 1}/400/400`
}));

function ProductCard({ p }) {
  return (
    <div className="pcard">
      <div className="pcard-top">
        <img src={p.image} alt={p.title} className="pcard-image" />
        <button className="pcard-wish" aria-label="wish">♡</button>
        <div className="pcard-badges">
          <span className="badge green">ORIGINAL</span>
          <span className="badge pink">CHEGIRMA</span>
        </div>
      </div>

      <div className="pcard-body">
        <div className="pcard-price-row">
          <div className="price">
            <div className="current">{p.price} so'm</div>
            {p.oldPrice && <div className="old">{p.oldPrice} so'm</div>}
          </div>
          <div className="inst">{p.installment}</div>
        </div>

        <div className="pcard-title">{p.title}</div>

        <div className="pcard-meta">
          <div className="rating">★ {p.rating} <span className="reviews">({p.reviews})</span></div>
        </div>

        <button className="pcard-action">🛒 Ertaga</button>
      </div>
    </div>
  );
}

export default function ProductGrid() {
  return (
    <div className="grid-wrap">
      {sampleProducts.map(p => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}