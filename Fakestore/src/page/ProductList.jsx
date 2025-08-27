import {useEffect, useState} from 'react'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductList(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() =>{
    let isMounted = true
    setLoading(true)
    fetch('https://fakestoreapi.com/products')
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch products')
        return r.json()
      })
      .then(data => {
        if (isMounted) setProducts(data)
      })
      .catch(err => {
        if (isMounted) setError(err.message)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => { isMounted = false }
  }, [])

  if (loading) return <p>Loading products…</p>
  if (error) return <p style={{color:'crimson'}}>Error Message: {error}</p>

  return (
    <div className="grid">
      {products.map(p => (
        <ProductCard
          key={p.id}
          id={p.id}
          title={p.title}
          price={p.price}
          image={p.image}
        />
      ))}
    </div>
  )
}
