
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onInquiryClick: () => void;
  onAuditClick: () => void;
  onPackagesClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onInquiryClick, onAuditClick, onPackagesClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { 
      name: 'Services', 
      href: '#services',
      subLinks: [
        { name: 'Instagram Growth', href: '#services' },
        { name: 'Reels Editing', href: '#services' },
        { name: 'Content Strategy', href: '#services' }
      ]
    },
    { 
      name: 'Strategy', 
      href: '#strategy',
      subLinks: [
        { name: 'Our Methodology', href: '#strategy' },
        { name: 'Growth Simulator', href: '#simulator' }
      ]
    },
    { 
      name: 'Packages', 
      isAction: true,
      onClick: onPackagesClick,
      subLinks: [
        { name: 'Growth Starter', onClick: onPackagesClick },
        { name: 'Agency Pro', onClick: onPackagesClick },
        { name: 'Elite Enterprise', onClick: onPackagesClick }
      ]
    },
    { 
      name: 'Resources', 
      href: '#faq',
      subLinks: [
        { name: 'Free Audit', onClick: onAuditClick },
        { name: 'About TX', href: '#about' },
        { name: 'FAQ', href: '#faq' }
      ]
    },
  ];

  const brandText = "ThriveX";

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-950/80 backdrop-blur-xl py-3 border-b border-white/5 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2 group"
        >
          <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex items-center">
            <span className="text-xl md:text-2xl font-bold font-heading tracking-tighter text-white flex items-center">
              {brandText.split("").map((char, i) => (
                <motion.span
                  key={i}
                  animate={{ 
                    color: char === 'X' ? ['#a855f7', '#d946ef', '#a855f7'] : ['#ffffff', '#e2e8f0', '#ffffff'],
                    textShadow: char === 'X' ? ['0 0 0px #a855f7', '0 0 10px #a855f7', '0 0 0px #a855f7'] : 'none'
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: i * 0.1,
                    ease: "easeInOut"
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </button>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative py-2"
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <button
                onClick={link.onClick}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center space-x-1 group"
              >
                <span>{link.name}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${hoveredLink === link.name ? 'rotate-180 text-purple-400' : ''}`} />
              </button>

              <AnimatePresence>
                {hoveredLink === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-48 glass rounded-2xl p-2 mt-2 shadow-2xl border border-white/10 z-[60]"
                  >
                    <div className="flex flex-col space-y-1">
                      {link.subLinks.map((sub: any) => (
                        <button
                          key={sub.name}
                          onClick={() => {
                            if (sub.onClick) sub.onClick();
                            else window.location.hash = sub.href;
                            setHoveredLink(null);
                          }}
                          className="text-left text-xs py-2.5 px-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all flex items-center justify-between group/sub"
                        >
                          {sub.name}
                          <span className="opacity-0 group-hover/sub:opacity-100 transition-opacity">→</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          
          <motion.button
            onClick={onInquiryClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 rounded-full bg-white text-slate-950 font-bold text-sm shadow-xl hover:bg-slate-200 transition-colors"
          >
            Send Inquiry
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 w-full h-screen bg-slate-950 p-6 md:hidden flex flex-col z-[100]"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-bold font-heading text-white">THRIVE<span className="text-purple-500">X</span></span>
              <button onClick={() => setMobileOpen(false)} className="text-white p-2"><X /></button>
            </div>

            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-white/5 pb-4">
                  <button
                    onClick={() => {
                      if (link.onClick) {
                        link.onClick();
                        setMobileOpen(false);
                      } else {
                        setMobileExpanded(mobileExpanded === link.name ? null : link.name);
                      }
                    }}
                    className="w-full text-left text-2xl font-bold flex justify-between items-center text-slate-100"
                  >
                    <span>{link.name}</span>
                    {!link.isAction && <ChevronDown className={`w-6 h-6 ${mobileExpanded === link.name ? 'rotate-180' : ''}`} />}
                  </button>
                  
                  <AnimatePresence>
                    {mobileExpanded === link.name && !link.isAction && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        className="overflow-hidden flex flex-col space-y-4 pt-4 pl-4"
                      >
                        {link.subLinks.map((sub: any) => (
                          <button
                            key={sub.name}
                            onClick={() => {
                              if (sub.onClick) sub.onClick();
                              else window.location.hash = sub.href;
                              setMobileOpen(false);
                            }}
                            className="text-left text-lg text-slate-400"
                          >
                            {sub.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              
              <button
                onClick={() => { onInquiryClick(); setMobileOpen(false); }}
                className="w-full py-5 rounded-2xl bg-purple-600 text-white font-bold text-xl"
              >
                Start Journey
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
