import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Car, Info, Mail, PlusCircle, Search, Facebook, Instagram, Youtube, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/', icon: <Car className="w-4 h-4" /> },
    { name: 'السيارات المعروضة', path: '/listings', icon: <Search className="w-4 h-4" /> },
    { name: 'بيع سيارتك', path: '/sell', icon: <PlusCircle className="w-4 h-4" /> },
    { name: 'نصائح ومقالات', path: '/blog', icon: <Info className="w-4 h-4" /> },
    { name: 'من نحن', path: '/about', icon: <Info className="w-4 h-4" /> },
    { name: 'اتصل بنا', path: '/contact', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3",
      scrolled ? "bg-white/90 backdrop-blur-lg shadow-md py-2" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-accent p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Car className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "text-2xl font-black tracking-tighter",
            scrolled ? "text-brand-dark" : "text-brand-dark lg:text-white"
          )}>
            قمر العيساوي<span className="text-brand-accent">.</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "font-bold text-sm transition-colors hover:text-brand-accent",
                location.pathname === link.path ? "text-brand-accent" : (scrolled ? "text-brand-dark" : "text-white")
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:07701234567" className="flex items-center gap-2 font-bold text-sm bg-brand-dark text-white px-4 py-2 rounded-lg">
            <Phone className="w-4 h-4" />
            07701234567
          </a>
          <Link to="/sell" className="btn-primary py-2 px-4 text-sm">
            أعلن عن سيارتك
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "lg:hidden p-2 rounded-lg",
            scrolled ? "text-brand-dark" : "text-brand-dark lg:text-white"
          )}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t lg:hidden overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl font-bold",
                    location.pathname === link.path ? "bg-brand-accent/10 text-brand-accent" : "text-brand-dark hover:bg-brand-gray"
                  )}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-3 mt-2">
                <a href="tel:07701234567" className="flex items-center justify-center gap-2 bg-brand-dark text-white p-3 rounded-xl font-bold">
                  <Phone className="w-4 h-4" />
                  اتصال
                </a>
                <a href="https://wa.me/9647701234567" className="flex items-center justify-center gap-2 bg-green-600 text-white p-3 rounded-xl font-bold">
                  <MessageCircle className="w-4 h-4" />
                  واتساب
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-accent p-2 rounded-lg">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter">
              قمر العيساوي<span className="text-brand-accent">.</span>
            </span>
          </Link>
          <p className="text-brand-muted leading-relaxed">
            المنصة الأولى في العراق لبيع وشراء السيارات. نحن دليلك الأذكى لاختيار سيارتك القادمة من خلال محتوى تعليمي وعروض حصرية.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand-accent transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand-accent transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand-accent transition-colors"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
          <ul className="space-y-4 text-brand-muted">
            <li><Link to="/listings" className="hover:text-white transition-colors">تصفح السيارات</Link></li>
            <li><Link to="/sell" className="hover:text-white transition-colors">أعلن عن سيارتك</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">نصائح ومقالات</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">من نحن</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-lg font-bold mb-6">تصنيفات شائعة</h4>
          <ul className="space-y-4 text-brand-muted">
            <li><Link to="/listings?type=family" className="hover:text-white transition-colors">سيارات عائلية</Link></li>
            <li><Link to="/listings?type=economy" className="hover:text-white transition-colors">سيارات اقتصادية</Link></li>
            <li><Link to="/listings?type=suv" className="hover:text-white transition-colors">سيارات دفع رباعي</Link></li>
            <li><Link to="/listings?type=new" className="hover:text-white transition-colors">سيارات زيرو</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6">اتصل بنا</h4>
          <ul className="space-y-4 text-brand-muted">
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-accent" />
              <span>07701234567</span>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-brand-accent" />
              <span>واتساب: 9647701234567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-accent" />
              <span>info@seyarti.iq</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-brand-accent" />
              <span>بغداد، العراق</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-muted">
        <p>© 2024 قمر العيساوي. جميع الحقوق محفوظة.</p>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-white">سياسة الخصوصية</Link>
          <Link to="/terms" className="hover:text-white">الشروط والأحكام</Link>
        </div>
      </div>
    </footer>
  );
};

export const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/9647701234567"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 left-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:mr-2 transition-all duration-300 font-bold whitespace-nowrap">
        تواصل معنا
      </span>
    </motion.a>
  );
};
