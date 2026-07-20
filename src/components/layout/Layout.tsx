import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Chatbot from './Chatbot';
import Prism from '../ui/Prism';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-white/20 shadow-sm" style={{ willChange: 'transform' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <img src="/logo.png" alt="Fly4Infotech Logo" className="h-12 w-auto object-contain transform group-hover:scale-105 transition-transform" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `hover:text-primary transition-colors relative ${isActive ? 'text-primary after:content-[""] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-primary' : 'text-muted'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/demo" className="btn-primary py-2 px-5 text-sm">
              Get Free Demo
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-foreground">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium p-2 hover:bg-slate-50 rounded-lg"
                >
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/demo"
                onClick={() => setIsOpen(false)}
                className="btn-primary text-center py-3"
              >
                Get Free Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950/80 backdrop-blur-lg text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-8">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <img src="/logo.png" alt="Fly4Infotech Logo" className="h-14 w-auto object-contain" />
          </Link>
          <p className="text-slate-400 leading-relaxed">
            Leading the revolution in GST billing and inventory management. Helping Indian businesses scale faster since 2024.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/features" className="hover:text-primary transition-colors">Features</Link></li>
            <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-slate-400">
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            <li><Link to="/demo" className="hover:text-primary transition-colors">Book a Demo</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-slate-400">
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">@</span>
              </div>
              <a href="mailto:gaikwad.ankush@gmail.com" className="hover:text-primary transition-colors">gaikwad.ankush@gmail.com</a>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-primary">
                <Phone size={18} />
              </div>
              <a href="tel:+919766545470" className="hover:text-primary transition-colors">+91 97665 45470</a>
            </li>
            <li className="text-sm">
              Tech Hub, Sector 5, Ahmedabad,<br />Gujarat, India - 380001
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
        <p>© 2026 Flyfour Infotech. All rights reserved. <span className="text-slate-600 block md:inline md:ml-2">| Developed by Nandan Gaikwad</span></p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-primary">Facebook</a>
          <a href="#" className="hover:text-primary">Twitter</a>
          <a href="#" className="hover:text-primary">LinkedIn</a>
          <a href="#" className="hover:text-primary">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="fixed inset-0 -z-10 bg-white">
        <Prism
          animationType="3drotate"
          timeScale={0.15}
          height={4.0}
          baseWidth={6.0}
          scale={3.0}
          hueShift={-0.2}
          colorFrequency={0.8}
          noise={0.1}
          glow={1.2}
          transparent={true}
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
};

export default Layout;
