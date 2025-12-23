// src/App.jsx
import React from "react";
import ProductList from "./ProductList.jsx";
import { products } from "./products.jsx";
import "./App.css";

export default function App() {
  return (
    <main className="app">
      <header className="header">
        <h1>Book Showcase</h1>
        <span className="subtitle">Welcome to our library</span>
      </header>

      <ProductList products={products} />
    </main>
  );
}