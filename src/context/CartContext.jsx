import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('kateck-cart') || '[]'))
  useEffect(() => localStorage.setItem('kateck-cart', JSON.stringify(items)), [items])
  const add = product => setItems(old => {
    const found = old.find(x => x.id === product.id)
    return found ? old.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x) : [...old, { ...product, qty: 1 }]
  })
  const remove = id => setItems(old => old.filter(x => x.id !== id))
  const change = (id, amount) => setItems(old => old.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + amount) } : x))
  const count = items.reduce((n, x) => n + x.qty, 0)
  const total = items.reduce((n, x) => n + x.price * x.qty, 0)
  const value = useMemo(() => ({ items, add, remove, change, count, total }), [items, count, total])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
