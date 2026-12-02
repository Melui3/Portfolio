import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PortfolioShell from './components/PortfolioShell'
import ClarityConsent from './components/ClarityConsent'
import ContactEvents from './components/ContactEvents'
import Seo from './components/Seo'
import Services from './pages/Services'
import Creations from './pages/Creations'
import About from './pages/About'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import Privacy from './pages/Privacy'
import Cookies from './pages/Cookies'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
    <Seo />
    <ContactEvents />
    <PortfolioShell>
      <Routes>
        <Route path="/apropos" element={<About />} />
        <Route path="/competences" element={<Skills />} />
        <Route path="/services" element={<Services />} />
        <Route path="/creations" element={<Creations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<Legal />} />
        <Route path="/politique-confidentialite" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/conditions-prestation" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PortfolioShell>
    <ClarityConsent />
  </BrowserRouter>
}
