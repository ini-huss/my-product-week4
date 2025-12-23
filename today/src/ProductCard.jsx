
import React from "react";
import "./App.css";

export default function ProductCard({ product }) {
  const { name, price, image, inStock, isFeatured, description } = product;
  const isPremium = price > 100;

  return (
    <article className={`card ${!inStock ? "out-of-stock" : ""}`}>
      <div className="card-header">
        <div className="badges">
          {isFeatured && <span className="badge featured">Featured</span>}
          {isPremium && <span className="badge premium">Premium Product</span>}
          {!inStock && <span className="badge out">Out of Stock</span>}
        </div>

        {image ? (
          <img src={image} alt={`${name} cover`} />
        ) : (
          null
        )}
      </div>

      <div className="card-body">
        <div className="title-row">
          <h3 className="card-title">{name}</h3>
          <span className="price">${price}</span>
        </div>

        {description && <p className="description">{description}</p>}

        <div className="actions">
          <button className="button primary" disabled={!inStock}>
            {inStock ? "Add to Cart" : "Notify Me"}
          </button>
          <button className="button ghost">Details</button>
        </div>
      </div>
    </article>
  );
}