/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Smile, GraduationCap, Award } from 'lucide-react';
import ustadzahAisyahImg from '../assets/images/ustadzah_aisyah_portrait_1796178489069.jpg';

interface Teacher {
  name: string;
  role: string;
  experience: string;
  imageUrl: string;
  quote: string;
}

export const Teachers: React.FC = () => {
  const teachers: Teacher[] = [
    {
      name: 'Ibu Hj. Siti Aminah, S.Pd.',
      role: 'Kepala Sekolah',
      experience: '12 Tahun Pengabdian',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80',
      quote: 'Mendidik dengan keteladanan, membimbing dengan kasih sayang demi fitrah suci ananda.'
    },
    {
      name: 'Ibu Ustadzah Aisyah Rahmawati, S.Pd.',
      role: 'Guru Sentra Ibadah & Karakter',
      experience: '8 Tahun Pengabdian',
      imageUrl: ustadzahAisyahImg,
      quote: 'Menanamkan adab, kecintaan beribadah, dan nilai ketauhidan sejak usia belia dengan cara yang menyenangkan.'
    },
    {
      name: 'Ibu Fatimah Azzahra, S.Pd.I.',
      role: 'Guru Sentra Seni & Kreativitas',
      experience: '6 Tahun Pengabdian',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80',
      quote: 'Menggali potensi estetika dan kebebasan berekspresi ananda lewat kriya, musik, dan warna.'
    },
    {
      name: 'Ibu Khadijah, S.Pd.',
      role: 'Guru Sentra Balok & Motorik',
      experience: '5 Tahun Pengabdian',
      imageUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&h=300&q=80',
      quote: 'Melatih ketangkasan koordinasi fisik dan logika spasial ananda melalui dunia bermain yang aktif.'
    }
  ];

  return (
    <section id="guru" className="py-24 bg-white relative overflow-hidden">
      {/* Soft background decor */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-soft/10 rounded-full filter blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
            Pendidik Kami
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
            Guru & Tenaga Pengajar Hebat
          </h2>
          <p className="font-sans text-base sm:text-lg text-text-dark/70 font-medium leading-relaxed">
            Didukung oleh ustadzah yang kompeten, sabar, dan berdedikasi penuh dalam merawat perkembangan moral, intelektual, serta sosial putra-putri Anda.
          </p>
        </div>

        {/* Teachers Grid - Warm Style with Circular Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className="bg-neutral-light/50 border border-primary-soft/40 hover:border-primary/25 rounded-3xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:bg-white group"
            >
              {/* Circular Photo Area */}
              <div className="relative mb-6">
                {/* Decorative outer circle background */}
                <div className="absolute inset-0 bg-primary-soft rounded-full -m-1.5 transform group-hover:rotate-6 transition-transform duration-300"></div>
                <div className="absolute inset-0 bg-accent-gold/25 rounded-full -m-0.5 transform -rotate-3 group-hover:scale-105 transition-transform duration-300"></div>
                
                {/* Real Image */}
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md relative z-10">
                  <img
                    src={teacher.imageUrl}
                    alt={teacher.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Small overlay badge with heart */}
                <div className="absolute -bottom-1 -right-1 bg-primary text-white w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-md z-20">
                  <Heart className="w-3.5 h-3.5 fill-white" />
                </div>
              </div>

              {/* Text Info */}
              <div className="flex flex-col gap-1.5 mb-4">
                <h3 className="font-display font-black text-base text-primary-dark group-hover:text-primary transition-colors leading-tight">
                  {teacher.name}
                </h3>
                <span className="font-sans text-xs text-primary font-bold bg-primary-soft/60 px-3 py-1 rounded-full self-center">
                  {teacher.role}
                </span>
                <span className="font-sans text-[10px] text-text-dark/50 font-bold flex items-center justify-center gap-1">
                  <Award className="w-3.5 h-3.5 text-accent-gold" />
                  {teacher.experience}
                </span>
              </div>

              {/* Quote / Warm Paragraph */}
              <p className="font-sans text-xs text-text-dark/70 font-semibold leading-relaxed italic border-t border-primary-soft/40 pt-4 mt-auto">
                "{teacher.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* Short stats or note below the grid */}
        <div className="mt-12 bg-primary-soft/20 border border-primary-soft/50 rounded-2xl p-5 text-center max-w-2xl mx-auto">
          <p className="font-sans text-xs sm:text-sm text-primary-dark font-bold flex items-center justify-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            <span>Seluruh pendidik kami memegang gelar Sarjana Pendidikan Anak Usia Dini (S1 PG-PAUD/Kependidikan) serta tersertifikasi kompetensi pendidik Islam.</span>
          </p>
        </div>

      </div>
    </section>
  );
};
