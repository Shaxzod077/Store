import React from "react";

export default function Filters({ categories, initialMin = 0, initialMax = 1000, filters, onChange }) {
  const { categories: selCats, priceMin, priceMax, ratingMin } = filters;

  function toggleCategory(cat) {
    const next = selCats.includes(cat) ? selCats.filter(c => c !== cat) : [...selCats, cat];
    onChange({ categories: next });
  }

  function handlePriceMax(e) {
    const v = Number(e.target.value);
    onChange({ priceMax: Math.max(v, priceMin) });
  }

  function handleRatingChange(e) {
    onChange({ ratingMin: Number(e.target.value) });
  }

  return (
    <div className="filters">
      <h3>Filters 🔎</h3>

      <section className="filter-section">
        <h4>Categories</h4>
        {categories.map(cat => (
          <label key={cat} className="checkbox-row">
            <input
              type="checkbox"
              checked={selCats.includes(cat)}
              onChange={() => toggleCategory(cat)}
            />
            <span className="cat-name">{cat}</span>
            <span className="cat-count">•</span>
          </label>
        ))}
      </section>

      <section className="filter-section">
        <h4>Price Range</h4>
        <div className="range-wrap">

          <input
            type="range"
            min={initialMin}
            max={initialMax}
            value={priceMax}
            onChange={handlePriceMax}
          />
        </div>
        <div className="price-labels">
          <span>${priceMin}</span>
          <span>${priceMax}</span>
        </div>
      </section>

      <section className="filter-section">
        <h4>Minimum Rating</h4>
        {[4,3,2,1].map(val => (
          <label key={val} className="checkbox-row">
            <input
              type="radio"
              name="rating"
              value={val}
              checked={ratingMin === val}
              onChange={handleRatingChange}
            />
            <span>{val}+ Stars</span>
          </label>
        ))}
        <label className="checkbox-row">
          <input
            type="radio"
            name="rating"
            value={0}
            checked={ratingMin === 0}
            onChange={handleRatingChange}
          />
          <span>Any rating</span>
        </label>
      </section>
    </div>
  );
}