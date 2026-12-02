/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Eye, X, Smile, Compass, Calendar, Award } from 'lucide-react';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'semua' | 'kegiatan-harian' | 'mpls' | 'acara-tahunan'>('semua');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  // Curated, beautiful real schoolchildren stock images for our precise categories
  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      title: 'Melukis Ceria Bersama',
      category: 'kegiatan-harian',
      imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
      description: 'Ananda berekspresi secara bebas mengeksplorasi perpaduan zat warna primer di atas media kanvas lukis.'
    },
    {
      id: 'gal-2',
      title: 'Hari Pertama Masuk Sekolah',
      category: 'mpls',
      imageUrl: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&h=1000&q=80', // Staggered height
      description: 'Penyambutan hangat guru-guru di depan gerbang sekolah pada hari pembukaan Masa Pengenalan Lingkungan Sekolah.'
    },
    {
      id: 'gal-3',
      title: 'Pentas Akhir Tahun Ajaran',
      category: 'acara-tahunan',
      imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      description: 'Pertunjukan seni tari dan drama kisah keteladanan yang dipersembahkan oleh seluruh siswa berprestasi.'
    },
    {
      id: 'gal-4',
      title: 'Praktek Shalat Berjamaah',
      category: 'kegiatan-harian',
      imageUrl: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&h=1000&q=80', // Staggered height
      description: 'Pembiasaan ibadah praktis shalat berjamaah sejak usia belia dengan adab tertib dan khusyuk.'
    },
    {
      id: 'gal-5',
      title: 'Keliling Sentra Pembelajaran',
      category: 'mpls',
      imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80',
      description: 'Ananda berparade mengenali sentra balok, sentra sains, serta menyapa teman-teman baru dengan penuh gembira.'
    },
    {
      id: 'gal-6',
      title: 'Pameran Kreasi Bahan Daur Ulang',
      category: 'acara-tahunan',
      imageUrl: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=800&q=80',
      description: 'Eksibisi karya seni kriya anak yang memanfaatkan bahan daur ulang ramah lingkungan (green crafting).'
    }
  ];

  const filterTabs = [
    { label: 'Semua Galeri', value: 'semua' },
    { label: 'Kegiatan Harian', value: 'kegiatan-harian' },
    { label: 'MPLS', value: 'mpls' },
    { label: 'Acara Tahunan', value: 'acara-tahunan' }
  ];

  const filteredItems = activeFilter === 'semua'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  // Helper formatting for labels
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'kegiatan-harian': return 'Kegiatan Harian';
      case 'mpls': return 'MPLS';
      case 'acara-tahunan': return 'Acara Tahunan';
      default: return cat;
    }
  };

  return (
    <section id="galeri" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
            Dokumentasi Sekolah
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
            Galeri Keceriaan Ananda di Sekolah
          </h2>
          <p className="font-sans text-base sm:text-lg text-text-dark/70 font-medium leading-relaxed">
            Intip setiap momen berharga, canda tawa, dan progres tumbuh kembang putra-putri tercinta dalam rangkaian aktivitas harian yang aman.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value as any)}
              className={`px-5 py-2.5 rounded-full font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer ${
                activeFilter === tab.value
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-neutral-light text-text-dark/70 hover:bg-primary-soft hover:text-primary-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TRUE MASONRY GRID LAYOUT */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="break-inside-avoid bg-neutral-light rounded-3xl overflow-hidden border border-primary-soft/40 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 cursor-pointer flex flex-col group"
            >
              {/* Photo Area */}
              <div className="relative overflow-hidden bg-primary-dark shrink-0">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay with zoom/view icon on hover */}
                <div className="absolute inset-0 bg-primary-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>

                {/* Tag Badge */}
                <div className="absolute top-4 left-4 bg-primary/95 backdrop-blur-xs text-white px-3 py-1 rounded-full font-display font-black text-[9px] tracking-wider uppercase">
                  {getCategoryLabel(item.category)}
                </div>
              </div>

              {/* Title & Description Area */}
              <div className="p-6 bg-white border-t border-neutral-light/50 flex flex-col flex-grow">
                <h3 className="font-display font-bold text-base text-primary-dark mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-text-dark/70 leading-relaxed font-semibold">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Image Detail Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 bg-primary-dark/95 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border-2 border-primary-soft">
              
              {/* Image Area */}
              <div className="relative aspect-[16/10] sm:aspect-video w-full bg-primary-dark">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-primary-dark/55 hover:bg-primary-dark/80 text-white border border-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Description Body */}
              <div className="p-6 sm:p-8 bg-white flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-display font-black text-[10px] bg-primary-soft text-primary-dark px-3 py-1 rounded-full tracking-wider uppercase">
                      {getCategoryLabel(selectedPhoto.category).toUpperCase()}
                    </span>
                    <h3 className="font-display font-black text-xl text-primary-dark mt-2.5">
                      {selectedPhoto.title}
                    </h3>
                  </div>
                  
                  <div className="flex gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 font-sans text-xs text-secondary-green font-bold">
                      <Smile className="w-4 h-4" />
                      Islam Berkemajuan
                    </span>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-base text-text-dark/80 leading-relaxed font-medium mt-1">
                  {selectedPhoto.description}
                </p>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-neutral-light bg-neutral-light/50 flex justify-between items-center text-xs text-text-dark/40 font-semibold">
                <span>Dokumentasi Resmi TK Aisyiyah Mentari</span>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="px-4 py-2 bg-primary text-white rounded-xl font-display font-bold hover:bg-primary-dark transition-all cursor-pointer"
                >
                  Kembali
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
