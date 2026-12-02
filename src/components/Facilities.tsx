/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, Compass, Heart, Activity, Check } from 'lucide-react';
import uksSanitasiImg from '../assets/images/uks_sanitasi_anak_1796178489148.jpg';

interface Facility {
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  icon: React.ComponentType<any>;
  details: string[];
}

export const Facilities: React.FC = () => {
  const facilities: Facility[] = [
    {
      title: 'Ruang Kelas Sentra Interaktif',
      category: 'Akademik & Kognitif',
      description: 'Ruangan bersih, full AC, dirancang ramah anak dengan sudut bento belajar multimedia, berkarpet empuk, serta bebas dari sudut tajam demi keselamatan eksplorasi.',
      imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&h=400&q=80',
      icon: BookOpen,
      details: ['Pendingin Udara (AC)', 'Karpet Lembut Edukatif', 'Peralatan Sentra Lengkap']
    },
    {
      title: 'Area Bermain Outdoor Hebat',
      category: 'Motorik Kasar & Sosialisasi',
      description: 'Taman bermain outdoor berumput sintetis tebal, dilengkapi dengan perosotan, ayunan, jembatan tali gantung, pasir kinetik, dan diawasi penuh oleh guru pendamping.',
      imageUrl: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=600&h=400&q=80',
      icon: Compass,
      details: ['Rumput Sintetis Tebal', 'Alat Bermain Non-Toxic', 'Pagar Pengaman Keliling']
    },
    {
      title: 'Mushola Kecil Mentari',
      category: 'Pembiasaan Karakter & Adab',
      description: 'Ruang ibadah khusus ananda untuk membiasakan tata cara wudhu, gerakan shalat berjamaah, hafalan juz amma harian, serta melatih adab bertingkah laku islami sejak dini.',
      imageUrl: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&h=400&q=80',
      icon: Heart,
      details: ['Sajadah Ukuran Anak', 'Tempat Wudhu Khusus', 'Speaker Islami Ramah Anak']
    },
    {
      title: 'UKS & Area Sanitasi Ramah Anak',
      category: 'Kesehatan & Keselamatan',
      description: 'Unit Kesehatan Sekolah (UKS) lengkap untuk penanganan pertama, serta wastafel cuci tangan baris rendah yang disesuaikan tinggi badan ananda untuk melatih hidup bersih.',
      imageUrl: uksSanitasiImg,
      icon: Activity,
      details: ['Obat-obatan Standar P3K', 'Wastafel Khusus Anak', 'Kasur Istirahat Nyaman']
    }
  ];

  return (
    <section id="fasilitas" className="py-24 bg-neutral-light relative overflow-hidden">
      {/* Soft background shape */}
      <div className="absolute top-12 right-0 w-80 h-80 bg-primary-soft/15 rounded-full filter blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
            Sarana & Prasarana
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
            Fasilitas Sekolah Aman & Representatif
          </h2>
          <p className="font-sans text-base sm:text-lg text-text-dark/70 font-medium leading-relaxed">
            Mendukung kebebasan beraktivitas anak secara aktif, sehat, dan kondusif dalam pengawasan penuh kasih sayang.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {facilities.map((fac, idx) => {
            const IconComponent = fac.icon;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-3xl overflow-hidden border border-primary-soft/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Photo Header */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-primary-dark">
                  <img
                    src={fac.imageUrl}
                    alt={fac.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category overlay */}
                  <div className="absolute top-4 left-4 bg-primary/95 text-white px-3.5 py-1.5 rounded-full font-display font-black text-[10px] tracking-wider uppercase shadow-md">
                    {fac.category}
                  </div>
                  
                  {/* Floating Circular Icon */}
                  <div className="absolute -bottom-6 right-6 w-14 h-14 bg-white text-primary rounded-full flex items-center justify-center shadow-lg border border-primary-soft/50 group-hover:bg-primary group-hover:text-white transition-all duration-300 z-10">
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg sm:text-xl text-primary-dark mb-3 group-hover:text-primary transition-colors">
                      {fac.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-text-dark/75 leading-relaxed font-semibold mb-6">
                      {fac.description}
                    </p>
                  </div>

                  {/* Details Bullet Points */}
                  <div className="border-t border-neutral-light/60 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {fac.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded-full bg-secondary-green/10 text-secondary-green flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className="font-sans text-[10px] sm:text-xs text-text-dark/85 font-extrabold leading-tight">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
