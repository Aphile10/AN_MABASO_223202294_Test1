import {useEffect, useState} from 'react'
import {useParams, Link} from 'react-router-dom'

export default function ProductDetail(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    setLoading(true)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch products')
        return r.json()
      })
      .then(data => { if (isMounted) setProduct(data) })
      .catch(err => { if (isMounted) setError(err.message) })
      .finally(() => { if (isMounted) setLoading(false) })
    return () => { isMounted = false }
  },[id])

  if (loading) return <p>Loading the product…</p>
  if (error) return <p style={{color:'crimson'}}>Error Message: {error}</p>
  if (!product) return <p>Not found.</p>

  return (
    <div className="detail">
      <Link to="/" className="back">Back to products</Link>

      <div className="detail-card">
        <img src={product.image} alt={product.title} className="detail-image" />
        <div className="detail-info">
          <h1>{product.title}</h1>
          <p className="detail-price">R{product.price.toFixed(2)}</p>
          <p className="detail-cat">Category: {product.category}</p>
          <p className="detail-desc">{product.description}</p>
        </div>
      </div>
    </div>
  )
}