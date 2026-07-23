import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    // Scroll trigger navbar background opacity transition
    const handleScroll = () => {
      if (window.scrollY > 50) {
        gsap.to(navRef.current, {
          backgroundColor: 'rgba(12, 15, 13, 0.95)',
          borderBottomColor: 'rgba(201, 168, 118, 0.2)',
          duration: 0.4,
          ease: 'power2.out'
        });
      } else {
        gsap.to(navRef.current, {
          backgroundColor: 'rgba(26, 46, 40, 0)',
          borderBottomColor: 'rgba(255, 255, 255, 0.1)',
          duration: 0.4,
          ease: 'power2.out'
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/10 py-4 px-6 md:px-12 backdrop-blur-sm"
      style={{ backgroundColor: 'rgba(26, 46, 40, 0)' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Brand logo & MP policy text */}
        <div className="flex items-center space-x-6">
          <a href="#" className="flex flex-col leading-none group">
            <span className="font-display text-2xl text-white tracking-widest transition-colors duration-300 group-hover:text-primary">
              INSIGHT
            </span>
            <span className="text-[9px] text-primary uppercase tracking-[0.3em] font-semibold">
              BY HARSH
            </span>
          </a>
          
          <div className="hidden md:flex items-center h-10 border-l border-white/20 pl-6">
            <div className="flex flex-col text-[10px] uppercase tracking-wider text-white/80 leading-snug">
              <span className="font-bold text-white">Hospitality Investment Advisory</span>
              <span className="text-primary/95 font-medium">MP Tourism Policy 2025</span>
            </div>
          </div>
        </div>

        {/* Center: Uppercase Nav links without chevrons matching screen.png */}
        <div className="hidden lg:flex items-center space-x-8 text-xs font-medium uppercase tracking-widest text-white/90">
          <a href="#" className="hover:text-primary transition-colors py-2">HOME</a>
          <a href="#solutions" className="hover:text-primary transition-colors py-2">SOLUTIONS</a>
          <a href="#opportunities" className="hover:text-primary transition-colors py-2">HOSPITALITY OPPORTUNITIES</a>
          <a href="#about" className="hover:text-primary transition-colors py-2">ABOUT US</a>
          <a href="#contact" className="hover:text-primary transition-colors py-2">CONTACT US</a>
        </div>

        {/* Right: Lowercase login button & Mobile toggle */}
        <div className="flex items-center space-x-4">
          <button className="bg-white text-brand-dark px-6 py-2.5 text-xs font-bold hover:bg-primary hover:text-white transition-all shadow-md font-sans">
            <span>login</span>
          </button>
          
          <button 
            className="lg:hidden text-white hover:text-primary transition-colors focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed top-[74px] left-0 w-full h-[calc(100vh-74px)] bg-brand-obsidian/98 border-t border-white/10 p-8 flex flex-col space-y-6 text-sm uppercase tracking-widest text-white/90 z-40 backdrop-blur-md">
          <a href="#" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors border-b border-white/5 pb-2">HOME</a>
          <a href="#solutions" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors border-b border-white/5 pb-2">SOLUTIONS</a>
          <a href="#opportunities" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors border-b border-white/5 pb-2">HOSPITALITY OPPORTUNITIES</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors border-b border-white/5 pb-2">ABOUT US</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors border-b border-white/5 pb-2">CONTACT US</a>
        </div>
      )}
    </nav>
  );
}
