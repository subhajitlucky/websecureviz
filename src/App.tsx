import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeProvider';
import { Navbar } from './components/common/Navbar';
import { Shield, Twitter, Github, Mail, ChevronRight } from 'lucide-react';
import { Button } from './components/ui/button';

// Pages
import Home from './pages/home/Home';
import LearningMap from './pages/learning-map/LearningMap';
import BrowserSecurity from './pages/topics/BrowserSecurity';
import XSS from './pages/topics/XSS';
import CSRF from './pages/topics/CSRF';
import CSP from './pages/topics/CSP';
import CORS from './pages/topics/CORS';
import Exercises from './pages/exercises/Exercises';
import ComingSoon from './pages/coming-soon/ComingSoon';
import About from './pages/about/About';

// Premium Footer
const Footer = () => {
  return (
    <footer className="border-t border-border bg-bg-elevated/50 backdrop-blur-xl relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
      <div className="container relative z-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-xl tracking-tight">WebSecure<span className="text-primary">Viz</span></span>
            </Link>
            <p className="text-base text-text-muted leading-relaxed font-medium">
              Revolutionizing web security education through immersive visual experiences and interactive deep-dives.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Github className="h-4 w-4" />, label: "GitHub" },
                { icon: <Twitter className="h-4 w-4" />, label: "Twitter" },
                { icon: <Mail className="h-4 w-4" />, label: "Email" }
              ].map((social, i) => (
                <Button key={i} variant="outline" size="icon" className="rounded-full h-10 w-10 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300" aria-label={social.label}>
                  {social.icon}
                </Button>
              ))}
            </div>
          </div>

          {/* Learn */}
          <div className="lg:pl-8">
            <h4 className="font-bold mb-6 text-sm uppercase tracking-[0.2em] text-text-muted">
              Curriculum
            </h4>
            <ul className="space-y-4 font-bold">
              <li><Link to="/roadmap" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> Roadmap</Link></li>
              <li><Link to="/xss" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> XSS Mastery</Link></li>
              <li><Link to="/csrf" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> CSRF Defense</Link></li>
              <li><Link to="/exercises" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> Lab Exercises</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div className="lg:pl-8">
            <h4 className="font-bold mb-6 text-sm uppercase tracking-[0.2em] text-text-muted">
              Platform
            </h4>
            <ul className="space-y-4 font-bold">
              <li><Link to="/about" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> Methodology</Link></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> Documentation</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> Change Log</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" /> Status</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:pl-8">
            <h4 className="font-bold mb-6 text-sm uppercase tracking-[0.2em] text-text-muted">
              Stay Updated
            </h4>
            <p className="text-sm text-text-muted mb-4 font-medium">Get the latest security visualizers delivered to your inbox.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-bg border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-full" />
              <Button size="sm" className="rounded-xl px-4">Join</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <p className="text-text-muted font-medium">
            © 2025 <span className="font-bold text-text">WebSecureViz</span>. Built with passion for security education.
          </p>
          <div className="flex items-center gap-6 font-bold">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-green-600 dark:text-green-400">All Systems Operational</span>
             </div>
             <div className="text-text-muted/50 hidden sm:block">|</div>
             <span className="text-text-muted">Privacy Policy</span>
             <span className="text-text-muted">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow pt-16">
            <Routes>
              {/* Home */}
              <Route path="/" element={<Home />} />

              {/* Learning Map */}
              <Route path="/roadmap" element={<LearningMap />} />

              {/* Topics */}
              <Route path="/browser-security" element={<BrowserSecurity />} />
              <Route path="/xss" element={<XSS />} />
              <Route path="/csrf" element={<CSRF />} />
              <Route path="/csp" element={<CSP />} />
              <Route path="/cors" element={<CORS />} />

              {/* Exercises */}
              <Route path="/exercises" element={<Exercises />} />

              {/* Coming Soon */}
              <Route path="/interactive" element={<ComingSoon />} />

              {/* About */}
              <Route path="/about" element={<About />} />

              {/* 404 Fallback */}
              <Route
                path="*"
                element={
                  <div className="container section">
                    <div className="max-w-4xl mx-auto card animate-slide-up">
                      <div className="card-body text-center py-16">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                          <span className="text-3xl font-bold text-primary">404</span>
                        </div>
                        <h2 className="text-2xl font-bold text-text mb-2">
                          Page Not Found
                        </h2>
                        <p className="text-text-muted mb-6">
                          The page you're looking for doesn't exist or has been moved.
                        </p>
                        <div className="flex justify-center gap-3">
                          <Link to="/" className="btn-primary btn-lg">
                            Go Home
                          </Link>
                          <Link to="/roadmap" className="btn-outline btn-lg">
                            View Roadmap
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;