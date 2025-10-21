import React from 'react'

export default function Cart({ items, onRemove, onUpdateQty }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <aside className="cart">
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map(i => (
            <li key={i.id} className="cart-item">
              <div>
                <strong>{i.name}</strong>
                <div className="muted">₹{i.price} x </div>
              </div>
              <div className="qty-row">
                <input
                  type="number"
                  min="1"
                  value={i.qty}
                  onChange={e => onUpdateQty(i.id, Math.max(1, Number(e.target.value) || 1))}
                />
                <button onClick={() => onRemove(i.id)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="checkout">
        <div>Total: <strong>₹{total}</strong></div>
        <button disabled={items.length===0} onClick={() => alert('Checkout flow not implemented in demo')}>Checkout</button>
      </div>
    </aside>
  )
}