import ProductList from './page/ProductList.jsx'
import ProductDetail from './page/ProductDetail.jsx'
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";

export default function App(){
  return(
    <Router>
      <div>
        <header style={styles.header}>
          <Link to="/" style={styles.brand}>MyStore</Link>
        </header>

        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

const styles ={
  header: {
    padding: '12px 20px',
    borderBottom: '1px solid #eee',
    position: 'sticky',
    top: 0,
    background: '#fff',
    zIndex: 10,
  },
  brand: { textDecoration: 'none', color: '#111', fontWeight: 800, fontSize: 20 },
  main: { padding: 16, maxWidth: 1200, margin: '0 auto' },
}