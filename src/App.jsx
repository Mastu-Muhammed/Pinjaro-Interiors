import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import CategoryPage from './pages/CategoryPage'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/seating" element={<CategoryPage />} />
        <Route path="/eating" element={<CategoryPage />} />
        <Route path="/sleeping" element={<CategoryPage />} />
      </Route>
    </Routes>
  )
}

export default App
