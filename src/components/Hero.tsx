/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, BookOpen, Award, Users, GraduationCap } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="beranda" className="relative pt-28 pb-32 md:pt-36 md:pb-40 bg-gradient-to-b from-primary-dark via-primary to-primary-dark text-white overflow-hidden">
      {/* Decorative Abstract Background Shapes */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-48 h-48 bg-accent-gold rounded-full filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary-green rounded-full filter blur-2xl animate-bounce-slow"></div>
        {/* Soft generic light rays */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white rounded-full filter blur-[120px] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copywriting */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-accent-gold font-display font-black text-xs sm:text-sm tracking-wider uppercase backdrop-blur-xs">
              <span className="flex h-2 w-2 rounded-full bg-accent-gold animate-ping"></span>
              Selamat Datang di TK Aisyiyah Mentari
            </div>

            {/* Main Title */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight tracking-tight">
              Membentuk Generasi <br />
              <span className="text-accent-gold">Cerdas, Kreatif</span> & <br />
              <span className="text-white border-b-4 border-secondary-green">Berakhlak Mulia</span>
            </h1>

            {/* Description */}
            <p className="font-sans text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl font-medium">
              Pendidikan Anak Usia Dini yang mengintegrasikan Kurikulum Merdeka dengan pembiasaan adab Islami serta nilai-nilai <strong>Islam Berkemajuan</strong> yang berorientasi masa depan, humanis, dan ramah anak.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <button
                onClick={() => onNavigate('spmb')}
                className="px-8 py-4 bg-accent-gold hover:bg-yellow-400 text-primary-dark font-display font-black text-base tracking-wide rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => onNavigate('program')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 hover:border-white/60 font-display font-bold text-base tracking-wide rounded-full transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Lihat Program Belajar
              </button>
            </div>
          </div>

          {/* Right Column: Smiling Schoolchild Image */}
          <div className="lg:col-span-5 relative">
            {/* Playful Floating Circles Backdrop */}
            <div className="absolute -inset-4 bg-white/5 rounded-3xl transform rotate-3 -z-10"></div>
            <div className="absolute -inset-2 bg-gradient-to-tr from-accent-gold/20 to-secondary-green/20 rounded-3xl transform -rotate-2 -z-10 blur-xs"></div>
            
            {/* The Main Image */}
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/90 aspect-[4/3] sm:aspect-video lg:aspect-[4/5] object-cover relative bg-primary-dark">
              <img
                src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&h=1000&q=80"
                alt="Aktivitas Belajar dan Bermain Anak TK"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
              {/* Image Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/40 to-transparent p-4 pt-12 text-white">
                <p className="font-display font-bold text-sm tracking-wide">
                  Aktivitas Belajar & Bermain
                </p>
                <p className="font-sans text-xs text-white/80">
                  Menumbuhkan kemandirian lewat eksplorasi kreatif harian
                </p>
              </div>
            </div>

            {/* Decorative Badges (Floating on Image) */}
            <div className="absolute -top-5 -right-5 bg-secondary-green text-white p-3.5 rounded-full shadow-lg border-2 border-white animate-bounce-slow hidden sm:flex items-center justify-center">
              <Award className="w-6 h-6 text-accent-gold" />
            </div>

            <div className="absolute -bottom-5 -left-5 bg-white text-primary-dark px-4 py-2.5 rounded-2xl shadow-lg border border-primary-soft hidden sm:flex items-center gap-2">
              <span className="flex h-3.5 w-3.5 rounded-full bg-secondary-green"></span>
              <span className="font-display font-black text-xs tracking-wide">AKREDITASI A</span>
            </div>
          </div>
        </div>

        {/* Floating Statistics Cards Overlapping Section Transition */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-20">
          
          {/* Card 1: Akreditasi */}
          <div className="bg-white text-text-dark p-6 rounded-2xl shadow-xl border border-primary-soft hover:shadow-2xl transition-all duration-300 flex items-center gap-5 transform hover:-translate-y-1">
            <div className="w-14 h-14 rounded-xl bg-primary-soft text-primary-dark flex items-center justify-center shrink-0">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="font-display font-black text-2xl text-primary-dark">Akreditasi A</div>
              <div className="font-sans text-xs sm:text-sm text-text-dark/70 font-medium">
                Peringkat "Sangat Baik" oleh BAN-PDM
              </div>
            </div>
          </div>

          {/* Card 2: Guru Tersertifikasi */}
          <div className="bg-white text-text-dark p-6 rounded-2xl shadow-xl border border-primary-soft hover:shadow-2xl transition-all duration-300 flex items-center gap-5 transform hover:-translate-y-1">
            <div className="w-14 h-14 rounded-xl bg-primary-soft text-primary-dark flex items-center justify-center shrink-0">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="font-display font-black text-2xl text-primary-dark">100% Tersertifikasi</div>
              <div className="font-sans text-xs sm:text-sm text-text-dark/70 font-medium">
                Pendidik S1 PAUD & tersertifikasi nasional
              </div>
            </div>
          </div>

          {/* Card 3: Rasio Ideal */}
          <div className="bg-white text-text-dark p-6 rounded-2xl shadow-xl border border-primary-soft hover:shadow-2xl transition-all duration-300 flex items-center gap-5 transform hover:-translate-y-1">
            <div className="w-14 h-14 rounded-xl bg-primary-soft text-primary-dark flex items-center justify-center shrink-0">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <div className="font-display font-black text-2xl text-primary-dark">Rasio 1 : 8</div>
              <div className="font-sans text-xs sm:text-sm text-text-dark/70 font-medium">
                Rasio guru & murid ideal untuk perhatian optimal
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Wave Decorative Transition at Bottom */}
      <div className="wave-bottom">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,53.05,16.29,80.93,22.26,165.7,40.33,252.13,67.74,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};
