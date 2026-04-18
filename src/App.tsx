import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect, useState, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Twitter, Phone, Mail, MapPin, ChevronRight, User } from 'lucide-react';
import { AppData, SiteSettings } from './types';
import { cn } from './lib/utils';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import MenuPage from './pages/Menu';
import Reservations from './pages/Reservations';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import AdminLogin from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/Dashboard';

const AppContext = createContext<{ 
  data: AppData | null; 
  refetch: () => Promise<void>; 
  isAdmin: boolean;
  setAdmin: (val: boolean) => void;
} | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAdmin } = useApp();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-serif font-bold tracking-tighter text-white">THE <span className="text-[#c5a368]">PLACE</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm uppercase tracking-widest transition-colors hover:text-[#c5a368]",
                  location.pathname === link.path ? "text-[#c5a368]" : "text-white/70"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/reservations" className="bg-[#c5a368] text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-[#b08e56] transition-colors">
              Book a Table
            </Link>
            {isAdmin && (
              <Link to="/admin" className="text-white/50 hover:text-white">
                <User size={20} />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-xl font-serif text-white hover:text-[#c5a368]"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/reservations"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-[#c5a368] text-white py-4 rounded-xl text-sm uppercase tracking-widest font-bold"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-serif font-bold tracking-tighter mb-6 block">THE <span className="text-[#c5a368]">PLACE</span></span>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              A culinary sanctuary where tradition meets innovation. Join us for a journey of taste and elegance.
            </p>
            <div className="flex space-x-4">
              <Instagram className="text-white/50 hover:text-[#c5a368] cursor-pointer transition-colors" size={20} />
              <Facebook className="text-white/50 hover:text-[#c5a368] cursor-pointer transition-colors" size={20} />
              <Twitter className="text-white/50 hover:text-[#c5a368] cursor-pointer transition-colors" size={20} />
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/menu" className="hover:text-white transition-colors">Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-white transition-colors">Reservations</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog & News</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Opening Hours</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="flex justify-between"><span>Mon - Thu</span> <span>17:00 - 22:00</span></li>
              <li className="flex justify-between"><span>Fri - Sat</span> <span>17:00 - 23:00</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>12:00 - 21:00</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#c5a368] shrink-0" />
                <span>123 Culinary Ave, Gastronomy District, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#c5a368] shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#c5a368] shrink-0" />
                <span>reservations@theplace.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-[10px] uppercase tracking-widest pr-2">
          <p>© 2026 THE PLACE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [isAdmin, setAdmin] = useState(false);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const json = await res.json();
      setData(json);

      const authRes = await fetch('/api/auth/verify');
      setAdmin(authRes.ok);
    } catch (err) {
      console.error('Failed to fetch data', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <div className="h-screen w-screen bg-black flex items-center justify-center text-white/30 tracking-widest text-xs uppercase animate-pulse">Initializing The Place...</div>;

  return (
    <AppContext.Provider value={{ data, refetch: fetchData, isAdmin, setAdmin }}>
      <BrowserRouter>
        <div className="bg-[#0a0a0a] min-h-screen selection:bg-[#c5a368]/30 selection:text-[#c5a368]">
          <Navbar />
          <main className="pt-20">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/reservations" element={<Reservations />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Legal type="privacy" />} />
                <Route path="/terms" element={<Legal type="terms" />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/*" element={<AdminDashboard />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
