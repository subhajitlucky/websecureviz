import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import BrowserSecurity from './pages/BrowserSecurity';
import Cors from './pages/Cors';
import Xss from './pages/Xss';
import Csrf from './pages/Csrf';
import Csp from './pages/Csp';
import Exercises from './pages/Exercises';
import Simulations from './pages/Simulations';
import About from './pages/About';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browser-security" element={<BrowserSecurity />} />
          <Route path="/cors" element={<Cors />} />
          <Route path="/xss" element={<Xss />} />
          <Route path="/csrf" element={<Csrf />} />
          <Route path="/csp" element={<Csp />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/simulations" element={<Simulations />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;