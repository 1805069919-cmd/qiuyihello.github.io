import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Article from './pages/Article'
import Contact from './pages/Contact'
import Home from './pages/Home'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/read/:id" element={<Article />} />
        <Route path="/portfolio" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
