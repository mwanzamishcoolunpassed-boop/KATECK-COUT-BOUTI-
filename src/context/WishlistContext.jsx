import React, { createContext, useContext, useEffect, useState } from 'react'
const WishlistContext = createContext(null)
export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => JSON.parse(localStorage.getItem('kateck-wishlist') || '[]'))
  useEffect(() => localStorage.setItem('kateck-wishlist', JSON.stringify(ids)), [ids])
  const toggle = id => setIds(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
  return <WishlistContext.Provider value={{ ids, toggle }}>{children}</WishlistContext.Provider>
}
export const useWishlist = () => useContext(WishlistContext)
