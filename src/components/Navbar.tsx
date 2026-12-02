/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  const menuItems = [
    { label: 'Beranda', id: 'beranda' },
    { label: 'Profil', id: 'profil' },
    { label: 'Program', id: 'program' },
    { label: 'SPMB', id: 'spmb' },
    { label: 'Galeri', id: 'galeri' },
    { label: 'Kontak', id: 'kontak' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple intersection observer approximation for active states
      const scrollPosition = window.scrollY + 120;
      for (const item of menuItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
        scrolled
          ? 'bg-white shadow-md py-3 border-b border-primary-soft/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('beranda')}
            className="flex items-center focus:outline-none cursor-pointer"
          >
            <Logo lightText={!scrolled} />
          </button>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`px-3 py-2 rounded-lg font-sans text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeSection === item.id
                    ? scrolled
                      ? 'text-primary bg-primary-soft/60 shadow-xs'
                      : 'text-accent-gold bg-white/10'
                    : scrolled
                    ? 'text-text-dark hover:text-primary hover:bg-neutral-light'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleLinkClick('spmb')}
              className={`px-5 py-2.5 rounded-full font-display font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-1.5 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 ${
                scrolled
                  ? 'bg-primary hover:bg-primary-dark text-white'
                  : 'bg-accent-gold hover:bg-yellow-400 text-primary-dark'
              }`}
            >
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-xl transition-all ${
                scrolled
                  ? 'text-text-dark hover:bg-neutral-light'
                  : 'text-white bg-white/10 hover:bg-white/25'
              } cursor-pointer`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-primary-soft shadow-xl py-4 px-4 flex flex-col gap-2 z-50 animate-fade-in">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`text-left px-4 py-3 rounded-xl font-sans text-base font-bold transition-all ${
                activeSection === item.id
                  ? 'bg-primary-soft text-primary'
                  : 'text-text-dark hover:bg-neutral-light hover:text-primary'
              } cursor-pointer`}
            >
              {item.label}
            </button>
          ))}
          <div className="h-[1px] bg-neutral-light my-2"></div>
          <button
            onClick={() => handleLinkClick('spmb')}
            className="w-full px-5 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-display font-bold text-base text-center shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Daftar Sekarang</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </nav>
  );
};
