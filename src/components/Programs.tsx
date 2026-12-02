/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Gamepad2, Heart, Shield, Users, X, Check, Calendar, Clock } from 'lucide-react';
import { ProgramItem } from '../types';

export const Programs: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  // List of 4 learning programs as specified
  const programs: ProgramItem[] = [
    {
      id: 'play-learn',
      title: 'Belajar Sambil Bermain',
      icon: 'Gamepad2',
      description: 'Mengembangkan sensorik-motorik, kreativitas, dan nalar kritis melalui metode permainan edukatif terarah.',
      detailedDescription: 'Pembelajaran berbasis sentra yang dirancang khusus untuk memantik rasa ingin tahu alami anak. Melalui pendekatan saintifik yang menyenangkan, anak-anak diajak mengeksplorasi konsep matematika awal, literasi dasar, dan eksperimen sains sederhana tanpa merasa terbebani.',
      activities: [
        'Sentra Balok & Konstruksi (Logika Ruang)',
        'Eksperimen Sains Sederhana (Mencampur Warna, Mengapung Tenggelam)',
        'Seni Kreatif & Kerajinan Tangan (Motorik Halus)',
        'Pengenalan Literasi & Numerasi Awal Berbasis Cerita'
      ],
      schedule: 'Senin - Kamis, 07:30 - 10:30 WIB'
    },
    {
      id: 'adab-ibadah',
      title: 'Pembiasaan Adab & Ibadah Harian',
      icon: 'Heart',
      description: 'Menanamkan akidah lurus, hafalan doa-doa harian, surat pendek, dan praktik shalat berjamaah sejak dini.',
      detailedDescription: 'Karakter keagamaan khas Muhammadiyah yang ramah anak, berkemajuan, dan inklusif. Kami berfokus pada pembentukan akhlak mulia melalui keteladanan (uswah hasanah), pembiasaan ibadah praktis harian secara gembira, serta pengenalan kisah-kisah inspiratif Islami.',
      activities: [
        'Praktik Wudhu & Shalat Dhuha Berjamaah',
        'Hafalan Surat Pendek Juz Amma & Hadits Pilihan',
        'Pembiasaan Doa Harian (Sebelum makan, tidur, belajar, dll)',
        'Kisah Keteladanan Nabi & Sahabat (Kisah Islami Interaktif)'
      ],
      schedule: 'Setiap Hari (Pembukaan & Penutupan Kelas)'
    },
    {
      id: 'expert-teachers',
      title: 'Guru Berpengalaman & Penyayang',
      icon: 'Users',
      description: 'Didukung oleh pendidik profesional lulusan S1 PAUD yang berdedikasi tinggi, sabar, dan penuh kasih sayang.',
      detailedDescription: 'Seluruh jajaran pendidik kami merupakan lulusan sarjana pendidikan anak usia dini yang bersertifikat resmi. Guru berperan aktif sebagai fasilitator dan mitra bermain anak, menerapkan disiplin positif tanpa kekerasan fisik atau verbal, serta mengutamakan kasih sayang.',
      activities: [
        'Pendampingan Belajar Individual Berbasis Tumbuh Kembang',
        'Laporan Perkembangan Anak Bulanan (Deskriptif)',
        'Konsultasi Berkala Orang Tua & Guru (Parenting Partnership)',
        'Deteksi Dini Tumbuh Kembang & Kesehatan Anak'
      ],
      schedule: 'Pendampingan Penuh Selama Jam Sekolah'
    },
    {
      id: 'safe-environment',
      title: 'Lingkungan Aman & Nyaman',
      icon: 'Shield',
      description: 'Fasilitas sekolah bersih, ruang kelas ber-AC, area bermain ramah anak, serta dilengkapi CCTV 24 jam.',
      detailedDescription: 'Keselamatan fisik dan psikis anak adalah prioritas mutlak. Kami menyediakan ruang kelas yang higienis, ber-AC, bebas dari benda tajam, area bermain luar ruangan dengan alas pengaman (soft flooring), serta sistem keamanan terpadu demi kenyamanan ananda belajar.',
      activities: [
        'Ruang Kelas Estetik & Ber-AC dengan Cahaya Alami',
        'Area Bermain Luar Ruangan Berstandar Keamanan Tinggi',
        'Sistem Keamanan CCTV & Protokol Penjemputan ID Card',
        'Penyemprotan Disinfektan Rutin & Pemeriksaan Higienitas'
      ],
      schedule: 'Terpantau 24 Jam Nonstop'
    }
  ];

  // Helper to map icon string to Lucide component
  const renderIcon = (iconName: string) => {
    const iconClass = "w-8 h-8 text-primary-dark";
    switch (iconName) {
      case 'Gamepad2':
        return <Gamepad2 className={iconClass} />;
      case 'Heart':
        return <Heart className={iconClass} />;
      case 'Users':
        return <Users className={iconClass} />;
      case 'Shield':
        return <Shield className={iconClass} />;
      default:
        return <Gamepad2 className={iconClass} />;
    }
  };

  return (
    <section id="program" className="py-24 bg-neutral-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
            Program Unggulan
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
            Program Belajar Terbaik untuk Ananda
          </h2>
          <p className="font-sans text-base sm:text-lg text-text-dark/70 font-medium leading-relaxed">
            Masa emas anak usia dini (Golden Age) dioptimalkan melalui integrasi nilai akademis, sosial-emosional, dan spiritual dalam ekosistem yang gembira.
          </p>
        </div>

        {/* 4 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((prog) => (
            <div
              key={prog.id}
              className="bg-white rounded-2xl p-6 shadow-md border border-primary-soft/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col justify-between group h-full"
            >
              <div>
                {/* Same icon in circle style for ALL cards: bg-primary-soft, icon-primary-dark */}
                <div className="w-16 h-16 rounded-2xl bg-primary-soft flex items-center justify-center mb-6 shadow-inner shrink-0 group-hover:scale-105 transition-transform duration-300">
                  {renderIcon(prog.icon)}
                </div>

                <h3 className="font-display font-bold text-lg text-primary-dark mb-3 group-hover:text-primary transition-colors">
                  {prog.title}
                </h3>

                <p className="font-sans text-sm text-text-dark/70 leading-relaxed font-medium mb-6">
                  {prog.description}
                </p>
              </div>

              <button
                onClick={() => setSelectedProgram(prog)}
                className="w-full py-2.5 px-4 bg-primary-soft/40 hover:bg-primary hover:text-white text-primary-dark rounded-xl font-display font-extrabold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
              >
                Selengkapnya
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Modal */}
        {selectedProgram && (
          <div className="fixed inset-0 bg-primary-dark/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-primary-soft relative animate-scale-up">
              
              {/* Modal Header */}
              <div className="p-6 border-b border-neutral-light flex items-start justify-between bg-primary-soft/30">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center shrink-0 shadow-inner">
                    {renderIcon(selectedProgram.icon)}
                  </div>
                  <div>
                    <h3 className="font-display font-black text-xl text-primary-dark">
                      {selectedProgram.title}
                    </h3>
                    <p className="font-sans text-xs text-secondary-green font-bold tracking-wider uppercase">
                      Kurikulum Berkemajuan
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="p-1.5 rounded-full bg-white hover:bg-neutral-light border border-primary-soft text-text-dark hover:text-primary transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div>
                  <h4 className="font-display font-bold text-sm text-primary-dark uppercase tracking-wider mb-2">
                    Deskripsi Lengkap
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-text-dark/80 leading-relaxed">
                    {selectedProgram.detailedDescription}
                  </p>
                </div>

                {/* Sub-Activities Grid */}
                <div>
                  <h4 className="font-display font-bold text-sm text-primary-dark uppercase tracking-wider mb-3">
                    Aktivitas Unggulan Siswa
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProgram.activities.map((act, index) => (
                      <div key={index} className="flex items-start gap-2.5 bg-neutral-light p-3 rounded-xl border border-primary-soft/30">
                        <div className="w-5 h-5 rounded-full bg-secondary-green/20 text-secondary-green flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="font-sans text-xs sm:text-sm text-text-dark/80 font-semibold leading-snug">
                          {act}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timing Info */}
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center bg-primary-soft/20 p-4 rounded-xl border border-primary/10">
                  <div className="flex items-center gap-2 text-primary-dark">
                    <Calendar className="w-5 h-5" />
                    <span className="font-sans text-xs sm:text-sm font-bold">Jadwal Program:</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-text-dark/80">
                    <Clock className="w-4 h-4 text-secondary-green" />
                    <span className="font-sans text-xs sm:text-sm font-semibold">{selectedProgram.schedule}</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-neutral-light flex justify-end gap-3 bg-neutral-light/50">
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="px-5 py-2.5 bg-white hover:bg-neutral-light border border-primary-soft text-text-dark rounded-xl font-display font-bold text-sm cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    setSelectedProgram(null);
                    // Scroll to register
                    const elem = document.getElementById('spmb');
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-display font-bold text-sm shadow-md cursor-pointer"
                >
                  Daftar Program Ini
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
