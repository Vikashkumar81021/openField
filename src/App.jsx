import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Footer, Header, RouteEffects } from './components/Shared';
import Home from './pages/Home';
import { About, Services } from './pages/Organization';
import { Article, Information } from './pages/Information';
import { Contact, FAQ, NotFound, Privacy } from './pages/Support';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouteEffects />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/information" element={<Information />} />
          <Route path="/information/:slug" element={<Article />} />
          <Route path="/services" element={<Services />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
