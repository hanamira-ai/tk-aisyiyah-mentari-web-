/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Users, GraduationCap, Smile, Calendar, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

interface WhyUsProps {
  onNavigate: (sectionId: string) => void;
}

export const WhyUs: React.FC<WhyUsProps> = ({ onNavigate }) => {
  return (
    <div id="kenapa-kami" className="relative">
      
      {/* SECTION D: Kenapa Memilih Kami */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Soft background shape */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-soft/20 rounded-full filter blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Kid's photo with pastel blue curved decorative background */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
              
              {/* Pastel Blue Curved Decorative Background */}
              <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-4 w-[85%] h-[90%] bg-primary-soft rounded-tl-[80px] rounded-br-[120px] rounded-tr-[40px] rounded-bl-[40px] -z-10 transform rotate-1"></div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent-gold/20 rounded-full -z-10 animate-pulse"></div>
              
              {/* Photo of child */}
              <div className="rounded-[40px] rounded-br-[100px] overflow-hidden border-4 border-white shadow-2xl aspect-square w-full max-w-md md:max-w-lg bg-neutral-light relative">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&h=600&q=80"
                  alt="Anak ceria belajar di TK"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-xs px-4.5 py-3 rounded-2xl border border-primary-soft shadow-lg">
                  <p className="font-display font-black text-xs text-primary-dark">Gembira & Kreatif</p>
                  <p className="font-sans text-[10px] text-text-dark/60 font-semibold">Tumbuh optimal sesuai fitrahnya</p>
                </div>
              </div>
            </div>

            {/* Right Column: Educational philosophy under Islam Berkemajuan */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider">
                Kenapa Memilih Kami?
              </div>
              
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark leading-tight">
                Membentuk Fondasi Kuat Melalui Nilai <span className="text-primary">Islam Berkemajuan</span>
              </h2>

              <p className="font-sans text-sm sm:text-base text-text-dark/80 leading-relaxed font-medium">
                Pendidikan anak usia dini di <strong>TK Aisyiyah Mentari</strong> dirancang khusus untuk mengawinkan keceriaan dunia bermain dengan kedalaman karakter Islami. Berdasarkan visi <em>Islam Berkemajuan</em>, kami tidak hanya mempersiapkan anak untuk cerdas secara kognitif, melainkan juga tangguh secara moral dan kreatif dalam berekspresi.
              </p>

              {/* Benefit Bullet points */}
              <div className="flex flex-col gap-3.5 w-full">
                {[
                  {
                    title: 'Pendidikan Akhlak & Adab Sejak Dini',
                    desc: 'Pembiasaan shalat berjamaah, doa harian, dan adab islami sopan santun dengan metode menyenangkan.'
                  },
                  {
                    title: 'Kurikulum Berbasis Sentra & Minat Anak',
                    desc: 'Mencakup pengembangan kognitif, motorik, bahasa, dan sosio-emosional yang disesuaikan keunikan ananda.'
                  },
                  {
                    title: 'Lingkungan Sekolah Aman & Ramah Anak',
                    desc: 'Fasilitas bermain representatif, bersih, diawasi dengan penuh kasih sayang oleh guru-guru tersertifikasi.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-secondary-green/10 text-secondary-green flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-primary-dark mb-0.5">
                        {item.title}
                      </h4>
                      <p className="font-sans text-xs text-text-dark/70 font-semibold leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Blue Solid Button */}
              <button
                onClick={() => onNavigate('spmb')}
                className="mt-4 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-display font-black text-sm sm:text-base tracking-wide rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>Daftarkan Putra-Putri Anda</span>
                <ArrowRight className="w-5 h-5" />
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION E: Section Statistik (social proof) */}
      <section className="bg-primary-dark py-12 relative overflow-hidden">
        {/* Soft background decor lines */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-white"></div>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            {[
              {
                number: '150+',
                label: 'Siswa Terdaftar',
                subLabel: 'Aktif Tahun Ini',
                icon: Users
              },
              {
                number: '15 Tahun',
                label: 'Dedikasi Pendidikan',
                subLabel: 'Sejak Tahun 2011',
                icon: Calendar
              },
              {
                number: '12 Guru',
                label: 'Tenaga Pengajar',
                subLabel: 'S1 PAUD & Kompeten',
                icon: GraduationCap
              },
              {
                number: '98%',
                label: 'Tingkat Kepuasan',
                subLabel: 'Hasil Survei Wali Murid',
                icon: Smile
              }
            ].map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center gap-3.5 hover:bg-white/10 transition-colors"
                >
                  {/* Outline circular icon */}
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  
                  <div className="flex flex-col gap-0.5">
                    <span className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-accent-gold leading-none">
                      {stat.number}
                    </span>
                    <span className="font-display font-bold text-xs sm:text-sm text-white mt-1.5 leading-tight">
                      {stat.label}
                    </span>
                    <span className="font-sans text-[10px] sm:text-xs text-white/60 font-medium">
                      {stat.subLabel}
                    </span>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

    </div>
  );
};
