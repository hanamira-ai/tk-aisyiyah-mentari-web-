/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Logo } from './Logo';
import { Facebook, Instagram, Youtube, Globe, Heart, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    onNavigate(id);
  };

  return (
    <footer className="bg-primary-dark text-white border-t-8 border-secondary-green relative">
      
      {/* 4-Column Grid layout with generous whitespace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.75fr)_minmax(0,1.45fr)_minmax(0,1fr)] gap-10 lg:gap-10 xl:gap-12">
          
          {/* Kolom 1: Tentang Singkat */}
          <div className="flex flex-col items-start gap-5 min-w-0">
            {/* White-tinted Logo container */}
            <div className="bg-white p-3 rounded-2xl inline-block shadow-lg">
              <Logo />
            </div>
            
            <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed font-semibold max-w-sm">
              TK Aisyiyah Mentari berkomitmen membimbing anak didik tumbuh optimal sesuai fitrah suci mereka, mengintegrasikan keceriaan dunia bermain dengan kedalaman akhlak mulia berkarakter Islam Berkemajuan.
            </p>
          </div>

          {/* Kolom 2: Menu Cepat */}
          <div className="flex flex-col gap-4 min-w-0">
            <h4 className="font-display font-black text-sm tracking-wider text-accent-gold uppercase pb-2 border-b border-white/10 w-fit">
              Menu Cepat
            </h4>
            <div className="flex flex-col gap-2.5 font-sans text-xs sm:text-sm font-bold text-white/80">
              {[
                { label: 'Beranda Utama', id: 'beranda' },
                { label: 'Profil Sekolah', id: 'profil' },
                { label: 'Program Belajar', id: 'program' },
                { label: 'Pendaftaran SPMB', id: 'spmb' },
                { label: 'Galeri Aktivitas', id: 'galeri' },
                { label: 'Hubungi Kontak', id: 'kontak' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left hover:text-accent-gold transition-colors cursor-pointer w-fit"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Kolom 3: Kontak */}
          <div className="flex flex-col gap-4 min-w-0">
            <h4 className="font-display font-black text-sm tracking-wider text-accent-gold uppercase pb-2 border-b border-white/10 w-fit">
              Kontak Sekolah
            </h4>
            <div className="flex flex-col gap-3.5 font-sans text-xs sm:text-sm text-white/80 font-semibold">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-accent-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Kompleks Islamic Center, Jalan KH. Ahmad Dahlan No. 45, Jakarta Pusat
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-accent-gold shrink-0" />
                <span className="font-bold whitespace-nowrap">+62 812-3456-7890</span>
              </div>
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <Mail className="w-4.5 h-4.5 text-accent-gold shrink-0 mt-0.5 sm:mt-0" />
                <span className="font-mono text-xs lg:text-[12.5px] xl:text-[13px] break-all sm:break-words">
                  info@tk-aisyiyahmentari.sch.id
                </span>
              </div>
            </div>
          </div>

          {/* Kolom 4: Ikuti Kami */}
          <div className="flex flex-col gap-4 min-w-0">
            <h4 className="font-display font-black text-sm tracking-wider text-accent-gold uppercase pb-2 border-b border-white/10 w-fit">
              Ikuti Kami
            </h4>
            <p className="font-sans text-xs text-white/70 font-semibold leading-relaxed mb-1">
              Dapatkan info terupdate dan dokumentasi harian ananda di media sosial:
            </p>
            {/* Social Medias with pill/round style */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
                { icon: Globe, href: '#', label: 'Website' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-primary-dark flex items-center justify-center transition-all duration-200 shadow-sm border border-white/15"
                >
                  <social.icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Baris bawah: copyright & credit */}
      <div className="bg-primary-dark/95 py-6 border-t border-white/5 text-xs text-white/60 font-semibold text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {currentYear} TK Aisyiyah Bustanul Athfal Mentari. Hak Cipta Dilindungi Undang-Undang.
          </p>
          
          <p className="flex items-center justify-center gap-1.5 text-[11px]">
            Tarbiyah Berkarakter
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            Islam Berkemajuan
          </p>
        </div>
      </div>

    </footer>
  );
};
