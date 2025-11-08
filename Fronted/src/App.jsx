import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Header/Header";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Somet from './pages/Some/Some'
import Footer from "./pages/Footer/Footer";
import Deals from "./pages/Deals/Deals";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path='/footer' element={<Somet/>} />
          <Route path="/deals" element={<Deals/>} />
        </Routes>
      </main>
      <Footer/>
    </>
  );
}