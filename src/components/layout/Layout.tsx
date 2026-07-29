import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Chatbot from './Chatbot';
import Silk from '../ui/Silk';
import CardNav from '../ui/CardNav';
import type { CardNavItem } from '../ui/CardNav';




const Navbar = () => {
  const items: CardNavItem[] = [
    {
      label: "Explore",
      bgColor: "#4f46e5",
      textColor: "#fff",
      links: [
        { label: "Home", to: "/", ariaLabel: "Go to Home" },
        { label: "Features", to: "/features", ariaLabel: "View Features" },
        { label: "Pricing", to: "/pricing", ariaLabel: "View Pricing" }
      ]
    },
    {
      label: "Company",
      bgColor: "#0f172a",
      textColor: "#fff",
      links: [
        { label: "About Us", to: "/about", ariaLabel: "Learn about Us" },
        { label: "Contact Us", to: "/contact", ariaLabel: "Contact Us" }
      ]
    },
    {
      label: "Demo",
      bgColor: "#10b981",
      textColor: "#fff",
      links: [
        { label: "Book a Demo", to: "/demo", ariaLabel: "Schedule a Demo" }
      ]
    }
  ];

  return (
    <CardNav
      logo="/logo.png"
      logoAlt="Flyfour Infotech Logo"
      items={items}
      baseColor="rgba(255, 255, 255, 0.9)"
      buttonBgColor="#4f46e5"
      buttonTextColor="#fff"
      ctaText="Free Demo"
      ctaTo="/demo"
    />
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
        <Silk
          speed={5}
          scale={1}
          color="#7B7481"
          noiseIntensity={1.5}
          rotation={0}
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
