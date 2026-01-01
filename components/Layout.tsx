
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Mail, Shield, Send } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { content } = useContent();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);
  const isActive = (path: string) => location.pathname === path;
  
  const isAdminPath = location.pathname.startsWith('/admin');
  const isHomePage = location.pathname === '/';

  const LOGO_URL = content.logo || "https://ik.imagekit.io/98jduiccr/craiyon_115508_image.png";
  const hiddenMenus = content.config?.hiddenMenus || [];
  const menuLabels = content.config?.menuLabels || {};

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/how-it-works', label: 'How it Works' },
    { path: '/events', label: 'Events' },
    { path: '/activities', label: 'Activities' },
    { path: '/team', label: 'Team' },
    { path: '/about', label: 'About' },
    { path: '/results', label: 'Results' },
  ];

  if (isAdminPath) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen w-full flex flex-col font-sans overflow-x-hidden bg-[#0a0512] text-white">
      
      {/* GLOBAL FIXED BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          {content.hero.heroImage && isHomePage && (
            <img 
              src={content.hero.heroImage} 
              alt="BG" 
              className="w-full h-full object-cover opacity-[0.2] animate-ken-burns blur-[1px]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-[#E4007C] via-[#A855F7] to-[#7A1CAC] opacity-100"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 opacity-100"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/20 backdrop-blur-3xl border-b border-white/10 py-3 shadow-2xl' : 'bg-transparent py-4 md:py-6'
      }`}>
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo and RU Branding Group */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              <Link to="/" className="flex items-center shrink-0">
                <img src={LOGO_URL} alt="Logo" className="h-7 md:h-11 w-auto object-contain brightness-0 invert" />
              </Link>
              
              {/* Separator */}
              <div className="h-6 md:h-8 w-[1px] bg-white/40 shrink-0 mx-1"></div>
              
              {/* University Name */}
              <span className="text-[14px] md:text-xl font-black text-white tracking-tighter whitespace-nowrap overflow-hidden">
                University of Rajshahi
              </span>
            </div>
            
            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center space-x-1 flex-grow justify-center px-2">
              {navItems.map(item => !hiddenMenus.includes(item.path) && (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  className={`px-3 py-2 rounded-xl text-[12px] font-black tracking-tight transition-all text-center leading-tight whitespace-nowrap ${
                    isActive(item.path) 
                      ? 'bg-white text-[#E4007C] shadow-xl' 
                      : 'text-white hover:text-white/80'
                  }`}
                >
                  {menuLabels[item.path] || item.label}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 shrink-0">
              {!hiddenMenus.includes('/register') && (
                <Link 
                  to="/register" 
                  className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full text-[13px] font-black bg-[#E4007C] text-white hover:scale-105 shadow-2xl transition-all uppercase tracking-wide border border-white/10"
                >
                  <Send size={16} className="shrink-0" />
                  <span className="whitespace-nowrap">REGISTER TEAM</span>
                </Link>
              )}

              {/* Menu Button - Hidden on desktop (xl) where nav items are visible */}
              <button 
                onClick={toggleMenu} 
                className="xl:hidden p-1.5 md:p-2.5 flex items-center justify-center rounded-full border border-white/30 text-white transition-all hover:bg-white/10"
              >
                 <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black/60 z-[60] backdrop-blur-md xl:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={closeMenu} />
      <div className={`fixed top-0 right-0 h-full w-[85%] max-w-[320px] z-[70] shadow-2xl transform transition-transform duration-500 xl:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} bg-[#1a0b2e] flex flex-col border-l border-white/10`}>
        <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
           <span className="font-black text-xl tracking-tighter uppercase text-white">Hult RU</span>
           <button onClick={closeMenu} className="p-2 rounded-full text-white/40 bg-white/10"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-1 flex-1 overflow-y-auto">
            {navItems.map(item => !hiddenMenus.includes(item.path) && (
              <Link key={item.path} to={item.path} onClick={closeMenu} className={`block px-5 py-4 rounded-xl text-sm font-black uppercase tracking-wider transition-all ${isActive(item.path) ? 'bg-[#E4007C] text-white shadow-xl' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                {menuLabels[item.path] || item.label}
              </Link>
            ))}
            <Link to="/register" onClick={closeMenu} className="block px-5 py-4 rounded-xl text-sm font-black bg-white text-[#E4007C] mt-4 text-center uppercase tracking-widest shadow-2xl flex items-center justify-center gap-2">
              <Send size={16} /> REGISTER TEAM
            </Link>
        </div>
      </div>

      <main className="flex-grow relative z-10 pt-16 md:pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black/40 text-white pt-16 pb-12 border-t border-white/10 relative z-20 backdrop-blur-xl mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
            <img src={LOGO_URL} alt="Logo" className="h-8 brightness-0 invert" />
            <div className="h-6 w-px bg-white/10 hidden md:block"></div>
            <h3 className="text-sm font-black tracking-widest uppercase text-white">University of Rajshahi</h3>
          </div>
          <p className="text-white/60 text-[12px] leading-relaxed max-w-xl font-bold mb-10">
            {content.footer?.text || "Leading a generation to change the world. The official Hult Prize On-Campus program at University of Rajshahi."}
          </p>
          <div className="flex space-x-4 mb-10">
            {content.footer?.facebook && <a href={content.footer.facebook} target="_blank" className="p-3 bg-white/5 rounded-full hover:bg-[#E4007C] transition-all border border-white/10 text-white"><Facebook size={16} /></a>}
            {content.footer?.instagram && <a href={content.footer.instagram} target="_blank" className="p-3 bg-white/5 rounded-full hover:bg-[#E4007C] transition-all border border-white/10 text-white"><Instagram size={16} /></a>}
            {content.footer?.email && <a href={`mailto:${content.footer.email}`} className="p-3 bg-white/5 rounded-full hover:bg-[#E4007C] transition-all border border-white/10 text-white"><Mail size={16} /></a>}
          </div>
          <div className="w-full h-px bg-white/5 mb-8"></div>
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6 px-4">
            <div className="flex items-center gap-4">
               <Link to="/admin" className="p-1 text-white/20 hover:text-white transition-all"><Shield size={12} /></Link>
               <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">© 2025 Hult Prize RU</p>
            </div>
            <div className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">
              Developed by <a href="https://nishanrahman.netlify.app/" target="_blank" className="text-white hover:text-[#E4007C] transition-colors underline decoration-pink-500">Nishan Rahman</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
