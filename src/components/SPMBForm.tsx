/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  HelpCircle, 
  Check, 
  Sparkles, 
  Send, 
  Receipt, 
  UserCheck, 
  MessageSquare, 
  Plus, 
  CheckCircle, 
  Smartphone, 
  Calendar, 
  FileText, 
  ClipboardList, 
  Clock, 
  MessageCircle, 
  ArrowRight,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { EnrollmentForm, FeeCalculation } from '../types';

// ==========================================
// G. CONTROL VISIBILITAS BIAYA PENDIDIKAN
// Ubah ke true untuk menampilkan kalkulator & rincian biaya.
// Jika false: tampilkan informasi kontak WhatsApp langsung.
// ==========================================
const SHOW_TUITION_FEE = false; 

interface Applicant extends EnrollmentForm {
  id: string;
  regDate: string;
  totalFee: number;
}

export const SPMBForm: React.FC = () => {
  // Mock recent registrations
  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: 'SPMB-2026-0034',
      parentName: 'Hendra Setiawan',
      whatsapp: '081234567890',
      childName: 'Muhammad Dzaki',
      childAge: 5,
      programChoice: 'tk-a',
      isMuhammadiyahMember: true,
      regDate: 'Hari ini, 10:25',
      totalFee: 2275000
    },
    {
      id: 'SPMB-2026-0033',
      parentName: 'Siti Rahmawati',
      whatsapp: '085799881122',
      childName: 'Aisyah Humaira',
      childAge: 4,
      programChoice: 'kb',
      isMuhammadiyahMember: false,
      regDate: 'Kemarin, 14:15',
      totalFee: 2200000
    }
  ]);

  // Form State
  const [formData, setFormData] = useState<EnrollmentForm>({
    parentName: '',
    whatsapp: '',
    childName: '',
    childAge: 4,
    programChoice: 'tk-a',
    isMuhammadiyahMember: false,
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [newRegId, setNewRegId] = useState('');
  const [loading, setLoading] = useState(false);

  // Fee Rules constants
  const BASE_FEES: Record<string, number> = {
    'kb': 1200000,    // Kelompok Bermain
    'tk-a': 1500000,  // TK A
    'tk-b': 1500000,  // TK B
  };

  const UNIFORM_FEE = 450000;
  const BOOK_FEE = 550000;
  const MONTHLY_SPP: Record<string, number> = {
    'kb': 200000,
    'tk-a': 250000,
    'tk-b': 250000,
  };

  // Calculate live fees
  const calculateFees = (data: EnrollmentForm): FeeCalculation => {
    const base = BASE_FEES[data.programChoice] || 1500000;
    const spp = MONTHLY_SPP[data.programChoice] || 250000;
    const discount = data.isMuhammadiyahMember ? Math.round(base * 0.15) : 0; // 15% discount on base fee
    const total = (base - discount) + UNIFORM_FEE + BOOK_FEE + spp;

    return {
      baseFee: base,
      uniformFee: UNIFORM_FEE,
      bookFee: BOOK_FEE,
      monthlySPP: spp,
      discount: discount,
      totalFirstPayment: total
    };
  };

  const currentFees = calculateFees(formData);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'childAge' ? parseInt(value, 10) || 0 : value
      }));
    }
  };

  const handleProgramQuickSelect = (programCode: string) => {
    setFormData(prev => ({
      ...prev,
      programChoice: programCode,
      childAge: programCode === 'kb' ? 3 : programCode === 'tk-a' ? 4 : 5
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.parentName || !formData.whatsapp || !formData.childName) {
      alert('Mohon lengkapi semua isian wajib (Nama Orang Tua, No. WhatsApp, Nama Anak).');
      return;
    }

    setLoading(true);

    // Simulate database insert
    setTimeout(() => {
      const randomId = `SPMB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newApplicant: Applicant = {
        ...formData,
        id: randomId,
        regDate: 'Hari ini, Baru saja',
        totalFee: currentFees.totalFirstPayment
      };

      setApplicants(prev => [newApplicant, ...prev]);
      setNewRegId(randomId);
      setLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      parentName: '',
      whatsapp: '',
      childName: '',
      childAge: 4,
      programChoice: 'tk-a',
      isMuhammadiyahMember: false,
      notes: ''
    });
    setIsSubmitted(false);
  };

  // Helper formatting to Rupiah
  const formatRp = (num: number) => {
    return 'Rp ' + num.toLocaleString('id-ID');
  };

  return (
    <section id="spmb" className="py-24 bg-neutral-light relative overflow-hidden">
      {/* Decorative stars / shapes */}
      <div className="absolute top-12 right-12 w-32 h-32 bg-accent-gold/10 rounded-full blur-2xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
            Pendaftaran Baru (SPMB)
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
            Sistem Penerimaan Murid Baru Terpadu
          </h2>
          <p className="font-sans text-base sm:text-lg text-text-dark/70 font-medium leading-relaxed">
            Daftarkan putra-putri Anda secara instan dan ketahui alur proses seleksi yang transparan serta ramah anak.
          </p>
        </div>

        {/* SECTION F: ALUR PENDAFTARAN (TIMELINE HORIZONTAL) */}
        <div className="mb-20">
          <h3 className="font-display font-black text-xl text-primary-dark text-center mb-8 flex items-center justify-center gap-2">
            <ClipboardList className="w-5.5 h-5.5 text-primary" />
            Alur Pendaftaran Murid Baru
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Connecting line on desktop */}
            <div className="hidden md:block absolute top-[44px] left-[12%] right-[12%] h-[2px] bg-primary-soft/80 -z-10"></div>
            
            {[
              {
                step: '1',
                title: 'Daftar Online',
                desc: 'Isi formulir registrasi awal dengan data calon murid secara lengkap di bawah ini.',
                icon: Smartphone
              },
              {
                step: '2',
                title: 'Verifikasi Berkas',
                desc: 'Menyerahkan dokumen (Akta Kelahiran, KK, Pasfoto) ke panitia pendaftaran.',
                icon: FileText
              },
              {
                step: '3',
                title: 'Pemetaan Potensi',
                desc: 'Observasi santai, ramah anak, serta wawancara konsultasi bersama wali murid.',
                icon: HelpCircle
              },
              {
                step: '4',
                title: 'Daftar Ulang',
                desc: 'Konfirmasi administrasi, fitting seragam, pengambilan buku paket, dan bersiap MPLS.',
                icon: CheckCircle
              }
            ].map((stepItem, index) => {
              const StepIcon = stepItem.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-2xl border border-primary-soft shadow-sm hover:shadow-md transition-shadow relative text-center flex flex-col items-center">
                  {/* Step Badge */}
                  <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-display font-black text-lg mb-4 shadow-md border-4 border-white relative z-10">
                    <StepIcon className="w-6 h-6" />
                    <span className="absolute -bottom-1 -right-1 bg-accent-gold text-primary-dark w-5 h-5 rounded-full text-[10px] flex items-center justify-center border border-white font-extrabold shadow-xs">
                      {stepItem.step}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-base text-primary-dark mb-1.5">{stepItem.title}</h4>
                  <p className="font-sans text-xs text-text-dark/70 font-semibold leading-relaxed">{stepItem.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* JADWAL & PERSYARATAN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Persyaratan Pendaftaran */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-primary-soft shadow-md">
            <h4 className="font-display font-black text-lg text-primary-dark mb-5 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-secondary-green" />
              Syarat Pendaftaran Fisik
            </h4>
            <div className="flex flex-col gap-3 font-sans text-xs sm:text-sm font-semibold text-text-dark/85">
              {[
                'Fotokopi Akta Kelahiran Anak (2 Lembar)',
                'Fotokopi Kartu Keluarga / KK (2 Lembar)',
                'Fotokopi KTP Kedua Orang Tua / Wali (1 Lembar)',
                'Pasfoto berwarna terbaru ukuran 3x4 (4 Lembar)',
                'Mengisi Formulir Kesiapan Belajar & Kesehatan Anak'
              ].map((requirement, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-light transition-colors">
                  <div className="w-6 h-6 bg-secondary-green/10 text-secondary-green rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{requirement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Jadwal Penting */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-primary-soft shadow-md flex flex-col justify-between">
            <div>
              <h4 className="font-display font-black text-lg text-primary-dark mb-5 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent-orange" />
                Jadwal Gelombang Pendaftaran
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  {
                    gel: 'Gelombang I (Utama)',
                    date: '1 Des 2025 - 28 Feb 2026',
                    promo: 'Potongan Uang Gedung 10%',
                    active: true
                  },
                  {
                    gel: 'Gelombang II (Khusus)',
                    date: '1 Mar 2026 - 31 Mei 2026',
                    promo: 'Fasilitas Terjamin',
                    active: false
                  },
                  {
                    gel: 'Gelombang III (Reguler)',
                    date: '1 Jun 2026 - Kuota Terpenuhi',
                    promo: 'Sesuai Sisa Kuota',
                    active: false
                  }
                ].map((schedule, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3.5 rounded-2xl border flex justify-between items-center ${
                      schedule.active 
                        ? 'border-accent-orange/40 bg-orange-50/20' 
                        : 'border-primary-soft/40 bg-neutral-light/50'
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-display font-bold text-xs sm:text-sm text-primary-dark flex items-center gap-1.5">
                        {schedule.gel}
                        {schedule.active && (
                          <span className="bg-accent-orange text-white text-[9px] px-1.5 py-0.5 rounded-full font-sans font-black tracking-wider uppercase animate-pulse">
                            Aktif
                          </span>
                        )}
                      </span>
                      <span className="font-sans text-[10px] sm:text-xs text-text-dark/60 font-semibold">{schedule.date}</span>
                    </div>
                    <span className="font-sans text-[10px] sm:text-xs text-secondary-green font-bold bg-green-50 px-2 py-1 rounded-lg">
                      {schedule.promo}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Form and Calc Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-primary-soft shadow-xl">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Section Title Inside */}
                <div className="border-b border-neutral-light pb-4">
                  <h3 className="font-display font-black text-lg text-primary-dark flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-primary" />
                    Formulir Registrasi Awal
                  </h3>
                  <p className="font-sans text-xs text-text-dark/60 font-semibold mt-0.5">
                    Isi data diri calon wali murid dan siswa di bawah ini dengan benar.
                  </p>
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Parent Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Nama Lengkap Orang Tua / Wali <span className="text-accent-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleInputChange}
                      placeholder="Contoh: Budi Santoso, S.T."
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Nomor WhatsApp Aktif <span className="text-accent-orange">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-sans text-sm text-text-dark/40 font-bold select-none">+62</span>
                      <input
                        type="tel"
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        placeholder="81234567890"
                        className="w-full pl-13 pr-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors"
                      />
                    </div>
                  </div>

                  {/* Child Name */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Nama Lengkap Calon Murid <span className="text-accent-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="childName"
                      required
                      value={formData.childName}
                      onChange={handleInputChange}
                      placeholder="Contoh: Muhammad Dzaky Al-Fatih"
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors"
                    />
                  </div>

                  {/* Child Age */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Usia Anak saat Mendaftar <span className="text-accent-orange">*</span>
                    </label>
                    <select
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-semibold transition-colors"
                    >
                      <option value="3">3 Tahun (Kelompok Bermain)</option>
                      <option value="4">4 Tahun (Taman Kanak-Kanak A)</option>
                      <option value="5">5 Tahun (Taman Kanak-Kanak B)</option>
                      <option value="6">6 Tahun (Persiapan SD)</option>
                    </select>
                  </div>

                  {/* Program Choice */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Pilihan Jenjang Kelas <span className="text-accent-orange">*</span>
                    </label>
                    <select
                      name="programChoice"
                      value={formData.programChoice}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-semibold transition-colors"
                    >
                      <option value="kb">Kelompok Bermain (KB / Playgroup)</option>
                      <option value="tk-a">Taman Kanak-Kanak Kelompok A (TK A)</option>
                      <option value="tk-b">Taman Kanak-Kanak Kelompok B (TK B)</option>
                    </select>
                  </div>

                </div>

                {/* Quick Selection Buttons for programs */}
                <div className="flex flex-wrap items-center gap-2 bg-primary-soft/30 p-3 rounded-xl border border-primary-soft">
                  <span className="font-display font-bold text-xs text-primary-dark mr-1 uppercase">Pintas Jenjang:</span>
                  <button
                    type="button"
                    onClick={() => handleProgramQuickSelect('kb')}
                    className={`px-3 py-1.5 rounded-lg font-sans text-xs font-bold transition-all ${
                      formData.programChoice === 'kb' ? 'bg-primary text-white' : 'bg-white text-primary-dark border border-primary-soft/60'
                    }`}
                  >
                    KB (3 Thn)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleProgramQuickSelect('tk-a')}
                    className={`px-3 py-1.5 rounded-lg font-sans text-xs font-bold transition-all ${
                      formData.programChoice === 'tk-a' ? 'bg-primary text-white' : 'bg-white text-primary-dark border border-primary-soft/60'
                    }`}
                  >
                    TK A (4 Thn)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleProgramQuickSelect('tk-b')}
                    className={`px-3 py-1.5 rounded-lg font-sans text-xs font-bold transition-all ${
                      formData.programChoice === 'tk-b' ? 'bg-primary text-white' : 'bg-white text-primary-dark border border-primary-soft/60'
                    }`}
                  >
                    TK B (5-6 Thn)
                  </button>
                </div>

                {/* Muhammadiyah Membership Checkbox */}
                <div className="p-4 rounded-xl border-2 border-secondary-green/30 bg-green-50/50 flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="isMuhammadiyahMember"
                    name="isMuhammadiyahMember"
                    checked={formData.isMuhammadiyahMember}
                    onChange={handleInputChange}
                    className="mt-1 w-5 h-5 accent-secondary-green cursor-pointer"
                  />
                  <div className="flex flex-col">
                    <label htmlFor="isMuhammadiyahMember" className="font-display font-black text-xs sm:text-sm text-secondary-green cursor-pointer">
                      Saya Anggota / Simpatisan Persyarikatan Muhammadiyah
                    </label>
                    <p className="font-sans text-[11px] sm:text-xs text-text-dark/60 font-medium leading-relaxed">
                      Centang kotak ini untuk mengaktifkan potongan khusus warga Muhammadiyah/Aisyiyah sebesar <strong>15%</strong> dari Uang Pangkal Gedung.
                    </p>
                  </div>
                </div>

                {/* Special Notes */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                    Catatan Khusus atau Pertanyaan (Opsional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Contoh: Anak kidal, memiliki alergi seafood, atau pertanyaan seputar metode pembelajaran..."
                    className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 bg-primary hover:bg-primary-dark disabled:bg-primary-soft text-white rounded-xl font-display font-extrabold text-base tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 ${
                    loading ? 'cursor-wait' : ''
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sedang Memproses...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Kirim Formulir Pendaftaran</span>
                    </>
                  )}
                </button>

              </form>
            ) : (
              // Thank you section after submission
              <div className="animate-fade-in text-center py-8 flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-secondary-green/10 text-secondary-green flex items-center justify-center">
                  <CheckCircle className="w-12 h-12" />
                </div>
                
                <div>
                  <h3 className="font-display font-black text-2xl text-primary-dark">
                    Pendaftaran Berhasil Dikirim!
                  </h3>
                  <p className="font-sans text-xs text-secondary-green font-extrabold tracking-wider uppercase mt-1">
                    NOMOR REGISTRASI: <span className="font-mono bg-green-50 px-2 py-0.5 rounded border border-secondary-green/20">{newRegId}</span>
                  </p>
                </div>

                <div className="bg-neutral-light p-5 rounded-2xl border border-primary-soft/40 text-left max-w-md w-full">
                  <h4 className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider mb-2 text-center">
                    Ringkasan Pendaftar
                  </h4>
                  <div className="flex flex-col gap-2 font-sans text-xs sm:text-sm text-text-dark/85 font-semibold">
                    <div className="flex justify-between border-b border-primary-soft/20 pb-1.5">
                      <span className="text-text-dark/50">Nama Anak:</span>
                      <span>{formData.childName}</span>
                    </div>
                    <div className="flex justify-between border-b border-primary-soft/20 pb-1.5">
                      <span className="text-text-dark/50">Usia / Jenjang:</span>
                      <span>{formData.childAge} Thn / {formData.programChoice.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between border-b border-primary-soft/20 pb-1.5">
                      <span className="text-text-dark/50">Nomor WA:</span>
                      <span>+62 {formData.whatsapp}</span>
                    </div>
                    {SHOW_TUITION_FEE && (
                      <div className="flex justify-between pb-1">
                        <span className="text-text-dark/50">Estimasi Biaya:</span>
                        <span className="text-primary font-bold">{formatRp(currentFees.totalFirstPayment)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="font-sans text-xs text-text-dark/60 leading-relaxed max-w-sm">
                  Tanda bukti pendaftaran awal telah dicatat. Staf Admin SPMB kami akan segera menghubungi Anda melalui nomor WhatsApp di atas dalam 1x24 jam untuk verifikasi dokumen fisik.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <button
                    onClick={resetForm}
                    className="flex-1 py-3 bg-neutral-light hover:bg-primary-soft/50 text-primary-dark border border-primary-soft font-display font-bold text-sm rounded-xl cursor-pointer"
                  >
                    Daftar Anak Lain
                  </button>
                  <a
                    href={`https://wa.me/62${formData.whatsapp}?text=Halo%20Admin%20TK%20Aisyiyah%20Mentari,%20saya%20sudah%20mengisi%20formulir%20SPMB%20Online%20dengan%20ID:%20${newRegId}.%20Bagaimana%20kelanjutan%20prosesnya?`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-display font-black text-sm rounded-xl flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Konfirmasi via WA</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: G. Pendaftaran & Biaya (dengan kontrol visibilitas SHOW_TUITION_FEE) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {SHOW_TUITION_FEE ? (
              /* If true: Tampilkan rincian biaya / kalkulator pembiayaan awal dengan nilai rekaan yang logis */
              <div className="bg-primary-dark text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
                {/* Background accent decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full filter blur-xl opacity-30 -z-10"></div>
                
                <div className="border-b border-white/10 pb-4 mb-6">
                  <h3 className="font-display font-black text-lg text-white flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-accent-gold" />
                    Kalkulator Biaya SPMB
                  </h3>
                  <p className="font-sans text-xs text-white/70 font-semibold mt-0.5">
                    Rincian investasi pendidikan tahun ajaran berjalan.
                  </p>
                </div>

                {/* Rincian itemized list */}
                <div className="flex flex-col gap-3 font-sans text-xs sm:text-sm">
                  
                  {/* 1. Uang Pangkal Gedung */}
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-white/80">Uang Pangkal / Gedung (Satu Kali)</span>
                    <span className="font-semibold text-white">{formatRp(currentFees.baseFee)}</span>
                  </div>

                  {/* Discount if applicable */}
                  {formData.isMuhammadiyahMember && (
                    <div className="flex justify-between items-center text-accent-gold pb-2 border-b border-white/5 font-semibold">
                      <span>Diskon Warga Persyarikatan (15%)</span>
                      <span>-{formatRp(currentFees.discount)}</span>
                    </div>
                  )}

                  {/* 2. Uang Seragam */}
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-white/80">Uang Seragam (5 Setelan Lengkap)</span>
                    <span className="font-semibold text-white">{formatRp(currentFees.uniformFee)}</span>
                  </div>

                  {/* 3. Paket Buku */}
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-white/80">Buku Paket, Modul & Alat Bahan Belajar</span>
                    <span className="font-semibold text-white">{formatRp(currentFees.bookFee)}</span>
                  </div>

                  {/* 4. SPP Bulanan */}
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <div className="flex items-center gap-1">
                      <span className="text-white/80">Uang SPP (Bulan Pertama)</span>
                      <div className="group relative">
                        <HelpCircle className="w-3.5 h-3.5 text-white/40 hover:text-white cursor-help" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white text-text-dark text-[10px] p-2.5 rounded-lg shadow-lg border border-primary-soft pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-30 font-medium">
                          Iuran bulanan tetap mencakup semua ekstrakurikuler internal wajib.
                        </div>
                      </div>
                    </div>
                    <span className="font-semibold text-white">{formatRp(currentFees.monthlySPP)}</span>
                  </div>

                  {/* Total Payment Accent Card */}
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/15 mt-4 flex flex-col gap-1.5">
                    <span className="font-display font-bold text-xs text-accent-gold uppercase tracking-widest text-center">
                      Total Pembayaran Pertama
                    </span>
                    <span className="font-display font-black text-2xl sm:text-3xl text-white text-center leading-none">
                      {formatRp(currentFees.totalFirstPayment)}
                    </span>
                    <span className="font-sans text-[10px] text-white/50 text-center font-medium italic">
                      *Mencakup seluruh biaya awal masuk hingga seragam & buku
                    </span>
                  </div>

                </div>
              </div>
            ) : (
              /* If false: tampilkan card "Informasi biaya pendidikan dapat ditanyakan langsung" + tombol CTA "Hubungi via WhatsApp" */
              <div className="bg-primary-dark text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[340px]">
                {/* Background accent decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full filter blur-xl opacity-30 -z-10"></div>
                
                <div className="flex flex-col gap-4">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="font-display font-black text-lg text-white flex items-center gap-2">
                      <Receipt className="w-5 h-5 text-accent-gold" />
                      Informasi Biaya Pendidikan
                    </h3>
                    <p className="font-sans text-[10px] text-white/60 font-semibold uppercase tracking-wider mt-0.5">
                      Hubungi Hubungan Masyarakat (Humas)
                    </p>
                  </div>
                  
                  <p className="font-sans text-xs sm:text-sm text-white/95 leading-relaxed font-semibold">
                    Informasi lengkap mengenai rincian biaya pendidikan tahun ajaran berjalan dapat ditanyakan langsung kepada layanan admin administrasi dan keuangan sekolah kami.
                  </p>
                  
                  <p className="font-sans text-[11px] sm:text-xs text-white/70 leading-relaxed">
                    Dapatkan katalog lengkap, info diskon khusus warga Persyarikatan, serta opsi kemudahan cicilan melalui layanan WhatsApp resmi kami.
                  </p>
                </div>

                <a
                  href="https://wa.me/6281234567890?text=Halo%20Admin%20TK%20Aisyiyah%20Mentari,%20saya%20ingin%20bertanya%20mengenai%20rincian%20biaya%20pendidikan..."
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full py-4 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-2xl font-display font-black text-sm tracking-wide text-center flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              </div>
            )}

            {/* List of Recent Applicants - Simulated Live Persistence */}
            <div className="bg-white p-5 rounded-3xl border border-primary-soft shadow-md">
              <h4 className="font-display font-bold text-xs text-primary-dark uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-secondary-green animate-pulse"></span>
                Pendaftar Terakhir (Sesi Ini)
              </h4>
              
              <div className="flex flex-col gap-3">
                {applicants.map((appl) => (
                  <div
                    key={appl.id}
                    className="flex justify-between items-center p-3 rounded-xl bg-neutral-light border border-primary-soft/30 hover:border-primary/20 transition-all text-xs"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-display font-bold text-primary-dark">{appl.childName}</span>
                      <span className="font-sans text-[10px] text-text-dark/60 font-semibold">
                        Ortu: {appl.parentName} • Usia {appl.childAge} Thn
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-0.5">
                      <span className="font-sans text-[10px] bg-secondary-green/10 text-secondary-green px-2 py-0.5 rounded-full font-bold">
                        {appl.id}
                      </span>
                      <span className="font-sans text-[10px] text-text-dark/40 font-medium italic">
                        {appl.regDate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
