import React, { useMemo, useState } from "react";
import Filters from "./Filter.jsx";
import ProductList from "./Product.jsx";

const initialProducts = [
  { id: 1, title: "Premium Wireless Headphones", price: 199, category: "Electronics", rating: 4.5, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Gloomy_Forest.jpg/1200px-Gloomy_Forest.jpg' },
  { id: 2, title: "Designer Cotton T-Shirt", price: 29, category: "Clothing", rating: 4.0, image:'https://play-lh.googleusercontent.com/tZ5TMat2jxox739YOaYDHEX1Hd4xZPm1iWu4aCuk7qczRAU1BSOMaa07AX-dYzB8vrs=w7680-h4320' },
  { id: 3, title: "JavaScript: The Definitive Guide", price: 45, category: "Books", rating: 4.3, image:'https://i.pinimg.com/originals/09/13/dd/0913dd8110f508921deaa58b0f99eb8e.jpg' },
  { id: 4, title: "Smart Home Security Camera", price: 89, category: "Home & Garden", rating: 4.1, image:'https://i.pinimg.com/originals/15/a2/ae/15a2aed1cfcf38cbc74aa910715ab16f.jpg' },
  { id: 5, title: "Trail Running Shoes", price: 120, category: "Sports", rating: 4.7, image:'https://avatars.mds.yandex.net/i?id=c1cd92a2a6e36cb5d62237177d13642f_l-9151021-images-thumbs&n=13' },
  { id: 6, title: "Blush Makeup Set", price: 35, category: "Beauty", rating: 3.9, image:'https://avatars.mds.yandex.net/i?id=5ab58c13947126885ecfc9436b8651b54146ae3e-10415072-images-thumbs&n=13' },
  { id: 7, title: "Noise Cancelling Earbuds", price: 79, category: "Electronics", rating: 4.2, image:'https://avatars.mds.yandex.net/i?id=909e289c71c520e85cbccff282584d89c8cdb25b-8241279-images-thumbs&n=13' },
  { id: 8, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://cdn.culture.ru/images/2b3228a3-1cf7-5fed-94f8-8bd134485f52' },
  { id: 9, title: "Hardcover Notebook Pack", price: 834, category: "Books", rating: 3.7, image:'https://domdecor74.ru/upload/iblock/700/700abcbec0c7b03cff2f791fffba4231.jpg' },
  { id: 10, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://avatars.mds.yandex.net/i?id=92dbe789ec8b339e178153d1a47649e31d595343-5101651-images-thumbs&ref=rim&n=33&w=480&h=211' },
  { id: 11, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://i.pinimg.com/originals/84/87/77/848777cc2c57292f87b8d8af36e0e3bc.jpg' },
  { id: 12, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://cdn1.ozone.ru/s3/multimedia-p/6115225837.jpg' },
  { id: 13, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://i.ytimg.com/vi/CPAuZQ9xvAY/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AHUBoAC4AOKAgwIABABGGAgZShMMA8=&rs=AOn4CLDKUfGk2Ryqr1e3MhN_iWQ8BOPDrA' },
  { id: 14, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://avatars.mds.yandex.net/i?id=00e8ad40e321fd730f7487a8f83e4a8b_l-8306751-images-thumbs&n=13' },
  { id: 15, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://i.pinimg.com/originals/c7/7b/d5/c77bd51221f3a6818c19852765030e42.jpg' },
  { id: 16, title: "Hardcover Notebook Pack", price: 12, category: "Books", rating: 3.7, image:'https://www.tapeciarnia.pl/tapety/normalne/tapeta-widok-ze-skaly-na-jezioro-i-gory.jpg' },
];

const allCategories = Array.from(new Set(initialProducts.map(p => p.category)));

export default function App() {
  const [filters, setFilters] = useState({
    categories: [],      
    priceMin: 0,
    priceMax: 1000,
    ratingMin: 0,
  });

  function handleFilterChange(changed) {
    setFilters(prev => ({ ...prev, ...changed }));
  }

const filteredProducts = useMemo(() => {
    return initialProducts.filter(p => {
      if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false;
      if (filters.ratingMin > 0 && Math.floor(p.rating) < filters.ratingMin) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="page">
      <aside className="sidebar">
        <Filters
          categories={allCategories}
          initialMin={0}
          initialMax={1000}
          filters={filters}
          onChange={handleFilterChange}
        />
      </aside>

      <main className="content">
        <div className="content-header">
          <h2>Products ({filteredProducts.length})</h2>
        </div>
        <ProductList products={filteredProducts} />
      </main>
    </div>

  );
}