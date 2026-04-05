import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  Hammer, 
  MessageSquare,
  Instagram,
  Facebook,
  Phone,
} from "lucide-react";
import { useState, useEffect } from "react";

// Import Pages
import Home from "./pages/Home";
import ServicesPage from "./pages/Services";
import ContactPage from "./pages/Contact";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled || location.pathname !== "/" ? "bg-brand-bone/80 backdrop-blur-md border-b border-brand-primary/10 py-4" : "bg-transparent py-8"}`}>
      <div className="section-container">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="bg-brand-primary p-2 rounded-lg group-hover:rotate-12 transition-transform duration-500">
                <Hammer className="text-white w-5 h-5" />
              </div>
            </div>
            <span className="text-xl font-display font-bold tracking-tight">
              Reading<span className="text-brand-accent-orange">Roofing</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-semibold transition-all hover:text-brand-accent-orange relative group ${location.pathname === link.href ? "text-brand-accent-orange" : "text-brand-primary/70"}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-accent-orange transition-all group-hover:w-full ${location.pathname === link.href ? "w-full" : "w-0"}`}></span>
              </Link>
            ))}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden p-2 text-brand-primary`}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: "auto" }} 
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white absolute top-full left-0 w-full overflow-hidden shadow-strong border-t border-slate-100"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  className={`text-lg font-display font-black uppercase tracking-widest hover:text-brand-accent-orange transition-colors ${location.pathname === link.href ? "text-brand-accent-orange" : "text-brand-primary"}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white py-32 border-t border-white/5">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5 space-y-12">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-white p-2 rounded-lg group-hover:rotate-12 transition-transform duration-500">
                <Hammer className="text-brand-primary w-5 h-5" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                Reading<span className="text-brand-accent-orange">Roofing</span>
              </span>
            </Link>
            <p className="text-white/60 max-w-md leading-relaxed">
              Reading's trusted roofing authority. We deliver professional protection for heritage and modern properties across Berkshire.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent-orange transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent-orange transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="technical-label text-brand-accent-blue mb-8">Navigation</h4>
              <ul className="space-y-4 text-white/60 font-display font-bold text-sm uppercase tracking-widest">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="technical-label text-brand-accent-teal mb-8">Expertise</h4>
              <ul className="space-y-4 text-white/60 font-display font-bold text-sm uppercase tracking-widest">
                <li>Domestic</li>
                <li>Industrial</li>
                <li>Flat Systems</li>
                <li>Repairs</li>
              </ul>
            </div>
            
            <div className="col-span-2 md:col-span-1">
              <h4 className="technical-label text-brand-accent-orange mb-8">Office</h4>
              <p className="text-white/60 font-display font-bold text-sm leading-relaxed uppercase tracking-widest">
                123 Broad Street<br />
                Reading, RG1 2BD<br />
                0118 000 0000
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="technical-label text-white/20">&copy; {new Date().getFullYear()} Reading Roofing Co. / All Rights Reserved.</p>
          <div className="flex gap-12">
            <span className="technical-label text-white/20 hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="technical-label text-white/20 hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingActions = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
      <a
        href="tel:01180000000"
        className="bg-brand-accent-orange text-white p-4 rounded-full shadow-xl hover:bg-brand-primary transition-all active:scale-95 group"
      >
        <Phone size={24} />
        <div className="absolute right-full mr-4 bg-white text-brand-primary px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none translate-x-2 group-hover:translate-x-0 border border-slate-100">
          <span className="text-xs font-bold block">Call 0118 000 0000</span>
        </div>
      </a>
      <a
        href="https://wa.me/447700000000"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-brand-accent-teal text-white p-4 rounded-full shadow-xl hover:bg-brand-primary transition-all active:scale-95 group"
      >
        <MessageSquare size={24} />
        <div className="absolute right-full mr-4 bg-white text-brand-primary px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none translate-x-2 group-hover:translate-x-0 border border-slate-100">
          <span className="text-xs font-bold block">WhatsApp Chat</span>
        </div>
      </a>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="antialiased selection:bg-brand-accent-orange selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <FloatingActions />
      </div>
    </Router>
  );
}
