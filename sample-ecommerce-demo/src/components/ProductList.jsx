import React from 'react'

export default function ProductList({ products, onAdd }) {
  return (
    <section className="product-list">
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => (
          <article key={p.id} className="card">
            <div className="thumb">🛍️</div>
            <h3>{p.name}</h3>
            <p className="desc">{p.description}</p>
            <div className="row">
              <strong>₹{p.price}</strong>
              <button onClick={() => onAdd(p)}>Add to cart</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}