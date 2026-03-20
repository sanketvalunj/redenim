import { create } from 'zustand'
const useCart = create((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (p) => set(s => {
    const ex = s.items.find(i => i._id === p._id)
    return ex
      ? { items: s.items.map(i => i._id === p._id ? { ...i, qty: i.qty+1 } : i) }
      : { items: [...s.items, { ...p, qty: 1 }] }
  }),
  removeItem: (id) => set(s => ({ items: s.items.filter(i => i._id !== id) })),
  clearCart: () => set({ items: [] }),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  get total() { return get().items.reduce((s,i) => s + i.price * i.qty, 0) },
  get count() { return get().items.reduce((s,i) => s + i.qty, 0) },
}))
export default useCart
