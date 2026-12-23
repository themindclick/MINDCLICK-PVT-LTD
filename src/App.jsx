
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Offers from './pages/Offer';
import ScrollToTop from './components/Layout/ScrollToTop';
import SEOManager from './components/SEOManager';

import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import SolutionsHub from './pages/SolutionsHub';
import AcademyLanding from './pages/AcademyLanding';
import ArticleView from './pages/ArticleView';
import ContactPage from './components/ContactPage';


function App() {
  return (
    <BrowserRouter>
      <SEOManager />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/solution" element={<SolutionsHub />} />

          <Route path="/education" element={<AcademyLanding />} />

          <Route path="/offer" element={<Offers />} />

          <Route path="education/:slug" element={<ArticleView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
