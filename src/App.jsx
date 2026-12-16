import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import { FavoritesProvider } from './lib/favorites'
import Home from './pages/Home'
import Properties from './pages/Properties'
import Property from './pages/Property'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'

/** بيمسك التمرير: لفوق عند تغيير الصفحة، وللسكشن لو اللينك فيه # */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export default function App() {
  const { pathname } = useLocation()

  return (
    <FavoritesProvider>
      <ScrollProgress />
      <Header />
      <ScrollManager />
      <main className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<Property />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </FavoritesProvider>
  )
}
