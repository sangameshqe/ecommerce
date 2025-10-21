import React, { useState, useEffect } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import products from './data/products'

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]')
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id)
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(p => p.id !== productId))
  }

  function updateQty(productId, qty) {
    setCart(prev => prev.map(p => p.id === productId ? { ...p, qty } : p))
  }

  return (
    <div className="app">
      <header><h1>Sample E‑commerce Demo</h1></header>
      <main>
        <ProductList products={products} onAdd={addToCart} />
        <Cart items={cart} onRemove={removeFromCart} onUpdateQty={updateQty} />
      </main>
      <footer><small>Demo app — not for production</small></footer>
    </div>
  )
}