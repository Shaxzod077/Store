import React from "react";
import "./Deals.css";

export default function ProductGrid({ category = "phone" }) {
  const images = Array.from({ length: 24 }).map((_, i) =>
    category === "phone"
      ? `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPgVqPfCA2AvKZIYM_vcKxX0ZSxJBeb7YUDQ&s${i}`
      : `https://www.imgonline.com.ua/examples/random-pixels-big.png${i}`
  );

  const sampleProducts = Array.from({ length: 24 }).map((_, i) => {
    const baseName =
      category === "phone"
        ? `Smartphone ${i + 1}`
        : `Kiyim ${i + 1}`;
    const price = Math.floor(Math.random() * 900000) + 50000;
    const oldPrice = Math.random() > 0.45 ? price + Math.floor(Math.random() * 30000) : null;
    const installment = `${Math.floor(price / 12).toLocaleString()} so'm/oyiga`;
    const rating = (Math.random() * 1.5 + 3.5).toFixed(1);
    const reviews = Math.floor(Math.random() * 3000) + 10;

    return {
      id: i + 1,
      title: baseName,
      price,
      oldPrice,
      installment,
      rating,
      reviews,
      image: images[i],
      badge: Math.random() > 0.6 ? "ORIGINAL" : null
    };
  });

  return (
    <div className="products-section">
      <h2 className="section-title">
        {category === "phone" ? "Telefonlar" : "Kiyim-kechak"} — 20 ta mahsulot
      </h2>

      <div className="product-grid">
        {sampleProducts.map((p) => (
          <article key={p.id} className="product-card">
            <div className="card-media">
              <img src={p.image} alt={p.title} />
              <button className="wish-btn" aria-label="wishlist">♡</button>
              {p.badge && <span className="top-badge">{p.badge}</span>}
            </div>

            <div className="card-body">
              <h3 className="card-title">{p.title}</h3>

              <div className="price-row">
                <div className="price-block">
                  <div className="price">
                    {p.price.toLocaleString()} so'm
                  </div>
                  {p.oldPrice && <div className="old-price">{p.oldPrice.toLocaleString()} so'm</div>}
                </div>
                <div className="installment">{p.installment}</div>
              </div>

              <p className="card-desc">Qisqacha tavsif — sifatli va ishonchli mahsulot.</p>

              <div className="meta-row">
                <div className="rating">★ {p.rating} <span className="reviews">({p.reviews})</span></div>
                <button className="add-btn">Ertaga</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}