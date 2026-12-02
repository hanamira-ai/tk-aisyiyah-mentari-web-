/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Heart, Compass, BookOpen, Sun, CheckCircle } from 'lucide-react';

type TabType = 'visi-misi' | 'nilai' | 'kurikulum';

export const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('visi-misi');

  const tabs = [
    { id: 'visi-misi', label: 'Visi & Misi' },
    { id: 'nilai', label: 'Nilai Utama' },
    { id: 'kurikulum', label: 'Kurikulum Ismuba' },
  ];

  return (
    <section id="profil" className="py-24 bg-white relative overflow-hidden">
      {/* Background soft geometric shape */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary-soft/30 rounded-full filter blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Islam Berkemajuan explanation */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-green/15 text-secondary-green font-display font-bold text-xs uppercase tracking-wider">
              Landasan Filosofis
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark leading-tight">
              Mendidik dengan Jiwa <span className="text-secondary-green">Islam Berkemajuan</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-text-dark/80 leading-relaxed font-medium">
              Kami meyakini bahwa setiap anak lahir dalam keadaan suci (fitrah) dan memiliki potensi kecerdasan yang tak terbatas. Terinspirasi oleh gerakan <strong>Muhammadiyah</strong>, kami menghadirkan pendidikan anak usia dini yang modern, berwawasan luas, gembira, serta tetap berakar kuat pada nilai-nilai ketauhidan yang murni.
            </p>

            <div className="w-full h-[1px] bg-neutral-light my-2"></div>

            {/* Quote block */}
            <div className="relative pl-5 border-l-4 border-accent-gold py-1">
              <span className="absolute -left-2 -top-4 text-6xl text-accent-gold/20 font-serif select-none">“</span>
              <p className="font-sans italic text-sm text-text-dark/70 font-semibold leading-relaxed">
                "Kiai Ahmad Dahlan mengajarkan kita untuk tidak hanya mencerdaskan otak, melainkan juga melembutkan hati melalui pembiasaan amal shalih sejak belia."
              </p>
              <p className="font-display font-bold text-xs text-primary-dark mt-2">
                — Spirit Tarbiyah Aisyiyah
              </p>
            </div>
          </div>

          {/* Right Side: Interactive Tabs and details */}
          <div className="lg:col-span-7 bg-neutral-light p-6 sm:p-8 rounded-3xl border border-primary-soft/50 shadow-lg">
            
            {/* Tabs Buttons Header */}
            <div className="flex border-b border-primary-soft/40 pb-2 mb-6 overflow-x-auto no-scrollbar gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`px-4 py-2.5 rounded-xl font-display font-bold text-sm tracking-wide transition-all duration-200 shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-primary text-white shadow-md'
                      : 'text-text-dark/60 hover:text-primary hover:bg-white/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[280px]">
              {/* Tab 1: Visi Misi */}
              {activeTab === 'visi-misi' && (
                <div className="animate-fade-in flex flex-col gap-5">
                  <div>
                    <h3 className="font-display font-black text-lg text-primary-dark mb-1.5 flex items-center gap-2">
                      <Sun className="w-5 h-5 text-accent-gold shrink-0" />
                      Visi Sekolah
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-text-dark/80 font-bold bg-white p-4 rounded-xl border border-primary-soft/30 leading-relaxed">
                      "Mewujudkan generasi anak usia dini yang religius-gembira, cerdas, kreatif, mandiri, dan berkarakter Islam Berkemajuan yang peduli sesama."
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-display font-black text-lg text-primary-dark mb-2.5 flex items-center gap-2">
                      <Compass className="w-5 h-5 text-secondary-green shrink-0" />
                      Misi Kami
                    </h3>
                    <div className="flex flex-col gap-2.5">
                      {[
                        'Melaksanakan pembelajaran Al-Islam dan Kemuhammadiyahan secara menyenangkan, aplikatif, dan kontekstual bagi anak-anak.',
                        'Menyelenggarakan kegiatan stimulasi kognitif, bahasa, motorik, dan sosio-emosional berlandaskan keunikan minat setiap anak.',
                        'Membiasakan perilaku hidup islami, bersih, sehat, disiplin, sopan santun, serta peduli pelestarian lingkungan hidup sejak dini.',
                        'Membangun kemitraan erat dengan orang tua dan masyarakat untuk menyelaraskan tumbuh kembang anak baik di rumah maupun di sekolah.'
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <div className="w-5 h-5 rounded-full bg-primary-soft text-primary-dark flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                            {i + 1}
                          </div>
                          <span className="font-sans text-sm text-text-dark/80 font-medium">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Nilai Utama */}
              {activeTab === 'nilai' && (
                <div className="animate-fade-in flex flex-col gap-6">
                  <p className="font-sans text-sm text-text-dark/70 leading-relaxed font-semibold">
                    Nilai-nilai fundamental yang kami integrasikan dalam setiap proses interaksi belajar di sekolah:
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Religius Gembira',
                        desc: 'Belajar beribadah dan mengenal Allah SWT dengan gembira, tanpa tekanan atau doktrin kaku.',
                        icon: Heart,
                        iconColor: 'text-accent-orange bg-red-50'
                      },
                      {
                        title: 'Nalar Kritis & Inovatif',
                        desc: 'Mendorong rasa penasaran, berani bertanya, dan memecahkan masalah sederhana secara mandiri.',
                        icon: Sparkles,
                        iconColor: 'text-accent-gold bg-yellow-50'
                      },
                      {
                        title: 'Kemandirian Beradab',
                        desc: 'Melatih keterampilan hidup (toilet training, merapikan mainan) dipadu adab kesopanan mulia.',
                        icon: CheckCircle,
                        iconColor: 'text-primary bg-primary-soft/50'
                      },
                      {
                        title: 'Sayang Lingkungan',
                        desc: 'Menanamkan kesadaran membuang sampah, merawat tanaman, dan menyayangi binatang ciptaan Allah.',
                        icon: Sun,
                        iconColor: 'text-secondary-green bg-green-50'
                      }
                    ].map((val, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-primary-soft/20 flex gap-3.5 items-start">
                        <div className={`p-2 rounded-lg shrink-0 ${val.iconColor}`}>
                          <val.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-sm text-primary-dark mb-0.5">
                            {val.title}
                          </h4>
                          <p className="font-sans text-[11px] sm:text-xs text-text-dark/70 font-medium leading-relaxed">
                            {val.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Kurikulum */}
              {activeTab === 'kurikulum' && (
                <div className="animate-fade-in flex flex-col gap-5">
                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-xl border border-primary-soft/30 mb-2">
                    <BookOpen className="w-12 h-12 text-primary shrink-0" />
                    <div>
                      <h4 className="font-display font-bold text-sm text-primary-dark">
                        Integrasi Kurikulum Nasional & Khas Kemuhammadiyahan
                      </h4>
                      <p className="font-sans text-xs text-text-dark/70 font-medium leading-relaxed">
                        Kami menggabungkan secara harmonis capaian pembelajaran Kurikulum Merdeka Kemendikbudristek dengan muatan khusus Keagamaan dan Kemuhammadiyahan (Ismuba).
                      </p>
                    </div>
                  </div>

                  <h4 className="font-display font-bold text-xs text-primary uppercase tracking-widest">
                    Materi Inti Pembelajaran Ismuba PAUD:
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Aqidah Keimanan yang bersahabat & kokoh',
                      'Hafalan Hadits harian & Doa anak shalih',
                      'Pengenalan huruf Hijaiyah, Tahsin gembira',
                      'Ibadah praktis (shalat, wudhu, sedekah)',
                      'Kemuhammadiyahan: Tokoh teladan & lambang',
                      'Bahasa Arab Dasar (Kosa kata bermain harian)'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-secondary-green shrink-0"></div>
                        <span className="font-sans text-xs sm:text-sm text-text-dark/85 font-semibold">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-sans text-[11px] sm:text-xs text-text-dark/50 italic mt-2 text-center">
                    *Tersedia program pendampingan inklusif bagi anak dengan kebutuhan stimulasi khusus.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
