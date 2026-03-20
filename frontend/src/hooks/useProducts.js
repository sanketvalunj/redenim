import { useState, useEffect } from 'react'
import api from '@/utils/api'
export default function useProducts(category = '') {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    setLoading(true)
    api.get('/products' + (category ? `?category=${category}` : ''))
      .then(r => setProducts(r.data.data))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [category])
  return { products, loading, error }
}
