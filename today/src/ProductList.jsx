
import React from "react";
import ProductCard from "./ProductCard.jsx";
import "./App.css";

export default function ProductList({ products = [] }) {
  if (!products.length) {
    return (
      <div className="empty">
        No products available at the moment.
      </div>
    );
  }

  return (
    <section className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}