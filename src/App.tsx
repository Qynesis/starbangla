import { Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { SvgSprite } from './components/SvgSprite'
import { AboutPage } from './pages/AboutPage'
import { CareerPage } from './pages/CareerPage'
import { ContactPage } from './pages/ContactPage'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import { InvestorPage } from './pages/InvestorPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OurCompanyPage } from './pages/OurCompanyPage'
import { ProductPage } from './pages/ProductPage'
import { ProductsPage } from './pages/ProductsPage'
import { SearchingReturnPage } from './pages/SearchingReturnPage'

export function App() {
  return (
    <>
      <SvgSprite />
      <Layout>
        {(shown) => (
          <Routes location={shown}>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/products/:group?" element={<ProductsPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/searching-return" element={<SearchingReturnPage />} />
            <Route path="/gallery/:album?" element={<GalleryPage />} />
            <Route path="/investor" element={<InvestorPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/our-company" element={<OurCompanyPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </Layout>
    </>
  )
}
