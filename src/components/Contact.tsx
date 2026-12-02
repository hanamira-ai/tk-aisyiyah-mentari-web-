/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  MessageSquare, 
  Sparkles, 
  User, 
  Smile 
} from 'lucide-react';
import { FAQItem } from '../types';

export const Contact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    emailOrWa: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Chatbot simulation state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([]);
  const [chatInput, setChatInput] = useState('');
  const [botTyping, setBotTyping] = useState(false);

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'Berapa batas minimal usia anak untuk masuk TK A?',
      answer: 'Batas minimal usia anak untuk masuk kelas TK A adalah 4 tahun per Juli pada tahun ajaran berjalan. Sedangkan untuk Kelompok Bermain (KB) minimal berusia 3 tahun, dan TK B berusia 5 tahun.',
      category: 'pendaftaran'
    },
    {
      id: 'faq-2',
      question: 'Apakah diperbolehkan melakukan trial class (kelas percobaan)?',
      answer: 'Tentu saja! Kami sangat menyambut program trial class gratis selama 1 hari bagi calon murid baru. Ini membantu ananda beradaptasi, mengenal guru, dan menikmati serunya bermain di sekolah terlebih dahulu.',
      category: 'pembelajaran'
    },
    {
      id: 'faq-3',
      question: 'Bagaimana kualifikasi para pendidik di TK Aisyiyah Mentari?',
      answer: 'Seluruh jajaran guru utama kami merupakan sarjana lulusan S1 PG-PAUD yang tersertifikasi kompetensi pendidik nasional, memiliki kesabaran ekstra, serta mendapatkan pembekalan intensif adab keagamaan khas Tarbiyah Aisyiyah.',
      category: 'akademik'
    },
    {
      id: 'faq-4',
      question: 'Apakah sekolah menyediakan katering makanan sehat?',
      answer: 'Ya, kami menyediakan program opsional Makan Sehat Bergizi (Katering Sehat) harian. Menu disusun higienis oleh ahli gizi anak untuk memastikan asupan nutrisi seimbang selama ananda berkegiatan di sekolah.',
      category: 'fasilitas'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.emailOrWa || !contactForm.message) {
      alert('Mohon isi semua kolom pesan.');
      return;
    }

    setIsSubmitting(true);

    // Simulate sending message to school admin and waking up AI counselor
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);

      const currentTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setChatMessages([
        {
          sender: 'user',
          text: `Halo, saya ${contactForm.name}. Pertanyaan saya: "${contactForm.message}"`,
          time: currentTime
        },
        {
          sender: 'bot',
          text: `Assalamu'alaikum Warahmatullahi Wabarakatuh, Ayah/Bunda ${contactForm.name}. Terima kasih telah menghubungi kami.`,
          time: currentTime
        }
      ]);

      // Simulate bot response after delay
      setBotTyping(true);
      setTimeout(() => {
        setBotTyping(false);
        setChatMessages(prev => [
          ...prev,
          {
            sender: 'bot',
            text: `Saya Ustadzah Aisyah, asisten virtual TK Aisyiyah Mentari. Pertanyaan Anda mengenai "${contactForm.message.substring(0, 30)}..." telah kami catat dalam antrean admin. \n\nApakah Ayah/Bunda ingin menjadwalkan kunjungan sekolah (trial class) atau berkonsultasi mengenai biaya masuk?`,
            time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 2000);

    }, 1500);
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time }]);
    setChatInput('');
    setBotTyping(true);

    // Dynamic smart responses based on keywords
    setTimeout(() => {
      setBotTyping(false);
      let reply = "Pesan Ayah/Bunda telah kami simpan. Tim administrasi kami akan segera menghubungi via WhatsApp untuk membantu proses pendaftaran secara detail. Terima kasih atas kepercayaannya.";
      
      const lower = userMsg.toLowerCase();
      if (lower.includes('biaya') || lower.includes('harga') || lower.includes('bayar')) {
        reply = "Untuk biaya pendaftaran awal, Ayah/Bunda dapat memanfaatkan simulasi di kalkulator SPMB kami di atas. Total awal masuk mencakup uang pangkal gedung, seragam lengkap, paket buku belajar, dan SPP bulan pertama. Silakan diskusikan opsi cicilan ringan dengan tim keuangan kami.";
      } else if (lower.includes('alamat') || lower.includes('lokasi') || lower.includes('peta')) {
        reply = "TK Aisyiyah Mentari beralamat di Kompleks Islamic Center, Jalan KH. Ahmad Dahlan No. 45, Jakarta Pusat. Kami beroperasi dari hari Senin hingga Jumat pukul 07.30 - 11.30 WIB. Silakan datang untuk survei sekolah langsung!";
      } else if (lower.includes('syarat') || lower.includes('daftar') || lower.includes('dokumen')) {
        reply = "Syarat pendaftaran cukup mudah:\n1. Fotokopi Akta Kelahiran Anak\n2. Fotokopi Kartu Keluarga\n3. Fotokopi KTP Orang Tua\nSemua berkas dapat diserahkan langsung saat verifikasi fisik.";
      } else if (lower.includes('trial') || lower.includes('coba') || lower.includes('kelas')) {
        reply = "Ayah/Bunda bisa menjadwalkan trial class gratis pada hari Selasa atau Rabu pagi. Silakan tentukan tanggalnya, biar kami siapkan kartu tamu istimewa untuk ananda!";
      }

      setChatMessages(prev => [
        ...prev,
        { sender: 'bot', text: reply, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }
      ]);
    }, 1500);
  };

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="relative">
      
      {/* FAQ SECTION: Generous Spacing */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* FAQ Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
              Tanya Jawab (FAQ)
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="font-sans text-base text-text-dark/70 font-medium leading-relaxed max-w-2xl mx-auto">
              Temukan jawaban cepat seputar syarat pendaftaran, kegiatan belajar mengajar, kurikulum, serta fasilitas pendukung sekolah kami.
            </p>
          </div>

          {/* Accordion List */}
          <div className="flex flex-col gap-4">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-primary-soft/60 rounded-2xl overflow-hidden shadow-xs hover:border-primary/20 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className={`w-full p-5 text-left font-display font-bold text-sm sm:text-base text-primary-dark flex justify-between items-center gap-4 cursor-pointer hover:bg-primary-soft/10 transition-colors ${
                      isOpen ? 'bg-primary-soft/20 text-primary' : ''
                    }`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-primary shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-text-dark/40 shrink-0" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="p-5 bg-white border-t border-primary-soft/30 font-sans text-xs sm:text-sm text-text-dark/80 font-semibold leading-relaxed animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION K: SECTION KONTAK */}
      <section id="kontak" className="py-24 bg-neutral-light relative overflow-hidden">
        {/* Soft decorative blur shape */}
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-soft/10 rounded-full filter blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Contact Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary font-display font-bold text-xs uppercase tracking-wider mb-3">
              Hubungi Hubmas
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark mb-4 leading-tight">
              Kirim Pesan & Konsultasi Langsung
            </h2>
            <p className="font-sans text-base sm:text-lg text-text-dark/70 font-medium leading-relaxed">
              Mempunyai pertanyaan khusus atau ingin berkonsultasi mengenai ananda? Hubungi kami dan tim kami akan segera membalas Anda.
            </p>
          </div>

          {/* 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
            
            {/* Left Column: Form Kontak (Background Putih Bersih) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-primary-soft/50 shadow-xl flex flex-col gap-6">
              <div>
                <h3 className="font-display font-black text-lg sm:text-xl text-primary-dark flex items-center gap-2 pb-3 border-b border-neutral-light">
                  <MessageSquare className="w-5.5 h-5.5 text-primary" />
                  Kirim Pesan Konsultasi
                </h3>
              </div>

              {!isSent ? (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4.5">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Nama Lengkap Anda <span className="text-accent-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={handleInputChange}
                      placeholder="Contoh: Ayah Budi / Bunda Rahma"
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Nomor WhatsApp / Email Aktif <span className="text-accent-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="emailOrWa"
                      required
                      value={contactForm.emailOrWa}
                      onChange={handleInputChange}
                      placeholder="Contoh: 081234567890 / bunda@email.com"
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-display font-bold text-xs text-primary-dark uppercase tracking-wider">
                      Isi Pesan / Pertanyaan <span className="text-accent-orange">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      value={contactForm.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Tuliskan pertanyaan seputar pendaftaran, trial class, kurikulum, atau penyesuaian khusus untuk ananda..."
                      className="px-4 py-3 bg-neutral-light border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-sm outline-none text-text-dark font-medium transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-display font-black text-sm tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sedang Mengirim...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4.5 h-4.5" />
                        <span>Kirim Pertanyaan Kami</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Interactive chatbot window shown after query submission */
                <div className="animate-fade-in flex flex-col gap-3 h-[380px] justify-between border border-primary-soft/60 p-4 rounded-2xl bg-neutral-light/40">
                  <div className="flex items-center gap-2 border-b border-primary-soft/50 pb-2.5 shrink-0">
                    <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
                      UA
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-xs sm:text-sm text-primary-dark flex items-center gap-1">
                        Ustadzah Aisyah
                        <Sparkles className="w-3.5 h-3.5 text-accent-gold" />
                      </h5>
                      <p className="font-sans text-[10px] text-secondary-green font-black">Asisten Virtual • Online</p>
                    </div>
                  </div>

                  {/* Messages container */}
                  <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2.5 py-2">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex flex-col max-w-[85%] text-xs p-3 rounded-xl ${
                          msg.sender === 'user'
                            ? 'bg-primary text-white self-end rounded-tr-none'
                            : 'bg-white text-text-dark border border-primary-soft/50 self-start rounded-tl-none font-semibold shadow-xs'
                        }`}
                      >
                        <span className="whitespace-pre-line leading-relaxed">{msg.text}</span>
                        <span className={`text-[8px] self-end mt-1 ${msg.sender === 'user' ? 'text-white/60' : 'text-text-dark/40'}`}>
                          {msg.time}
                        </span>
                      </div>
                    ))}

                    {botTyping && (
                      <div className="bg-white border border-primary-soft/50 p-2.5 rounded-xl rounded-tl-none self-start flex gap-1 items-center max-w-[60%] shrink-0 shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    )}
                  </div>

                  {/* Chat input form */}
                  <form onSubmit={handleSendChatMessage} className="flex gap-2 border-t border-primary-soft/60 pt-2.5 shrink-0">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Tanya syarat, lokasi, atau jadwalkan trial..."
                      className="flex-1 px-3.5 py-2.5 bg-white border border-primary-soft/60 focus:border-primary rounded-xl font-sans text-xs outline-none text-text-dark font-semibold shadow-xs"
                    />
                    <button
                      type="submit"
                      className="p-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl cursor-pointer shadow-xs transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Right Column: Card Info Kontak (Background Biru Tua Solid, Ikon Lingkaran Putih) */}
            <div className="lg:col-span-5 bg-primary-dark text-white p-6 sm:p-10 rounded-3xl shadow-xl border-b-8 border-secondary-green flex flex-col justify-between">
              <div className="flex flex-col gap-6">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-display font-black text-lg sm:text-xl text-accent-gold uppercase tracking-wider">
                    Informasi Hubmas
                  </h3>
                  <p className="font-sans text-[11px] text-white/60 font-semibold tracking-wider uppercase mt-1">
                    TK Aisyiyah Mentari Jakarta
                  </p>
                </div>

                <div className="flex flex-col gap-6 font-sans text-xs sm:text-sm">
                  
                  {/* 1. Alamat */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-white text-primary-dark flex items-center justify-center shrink-0 shadow-md">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-display font-black text-xs text-accent-gold uppercase tracking-widest">Alamat Kampus</p>
                      <p className="text-white/80 font-medium leading-relaxed">
                        Kompleks Islamic Center, Jalan KH. Ahmad Dahlan No. 45, Mentari Baru, Jakarta Pusat
                      </p>
                    </div>
                  </div>

                  {/* 2. WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-white text-primary-dark flex items-center justify-center shrink-0 shadow-md">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-display font-black text-xs text-accent-gold uppercase tracking-widest">WhatsApp Hotline</p>
                      <p className="text-white/80 font-bold tracking-wide text-sm sm:text-base">
                        +62 812-3456-7890
                      </p>
                    </div>
                  </div>

                  {/* 3. Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-white text-primary-dark flex items-center justify-center shrink-0 shadow-md">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-display font-black text-xs text-accent-gold uppercase tracking-widest">Email Resmi</p>
                      <p className="text-white/80 font-medium font-mono">
                        info@tk-aisyiyahmentari.sch.id
                      </p>
                    </div>
                  </div>

                  {/* 4. Jam Operasional */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-white text-primary-dark flex items-center justify-center shrink-0 shadow-md">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-display font-black text-xs text-accent-gold uppercase tracking-widest">Jam Operasional</p>
                      <p className="text-white/80 font-medium">
                        Senin - Jumat | Pukul 07.30 - 13.00 WIB
                      </p>
                      <span className="text-[10px] text-white/50 italic font-semibold mt-0.5">
                        *Tutup pada hari Sabtu, Minggu & Hari Libur Nasional
                      </span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom Authority Affiliation Note */}
              <div className="mt-8 pt-6 border-t border-white/10 text-center sm:text-left">
                <span className="font-display font-bold text-[10px] bg-white/10 text-white/90 px-3 py-1 rounded-full uppercase tracking-wider">
                  NPSN: 20394857 • Terakreditasi A
                </span>
              </div>
            </div>

          </div>

          {/* Embed Peta di Bawahnya (Placeholder Iframe Google Maps) */}
          <div className="rounded-[32px] overflow-hidden border-4 border-white shadow-2xl relative z-10">
            <iframe
              title="Peta Lokasi TK Aisyiyah Mentari"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6212871032543!2d106.8247076!3d-6.1813471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4251cd6568b%3A0xf64f77774ff4ba0!2sJl.%20K.H.%20Wahid%20Hasyim%2C%20Menteng%2C%20Kota%20Jakarta%20Pusat%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1711234567890!5m2!1sid!2sid"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full grayscale-50 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300 min-h-[350px]"
            ></iframe>
          </div>

        </div>
      </section>

    </div>
  );
};
