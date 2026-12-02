/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { WhyUs } from './components/WhyUs';
import { Programs } from './components/Programs';
import { SPMBForm } from './components/SPMBForm';
import { Gallery } from './components/Gallery';
import { Teachers } from './components/Teachers';
import { Facilities } from './components/Facilities';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  
  // Handle smooth navigation to specific section IDs
  const handleNavigate = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const offset = 80; // Offset for fixed navbar
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    // Scroll to top on fresh load
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-text-dark font-sans selection:bg-primary-soft selection:text-primary-dark">
      
      {/* 1. Navigation Header */}
      <Navbar onNavigate={handleNavigate} />

      {/* 2. Hero Presentation Stage (with Stats & Wave decoration) */}
      <Hero onNavigate={handleNavigate} />

      {/* 3. Islam Berkemajuan Philosophy & Interactive Vision/Mission Tabs */}
      <Profile />

      {/* 3b. Kenapa Memilih Kami & Statistik (D & E Sections) */}
      <WhyUs onNavigate={handleNavigate} />

      {/* 4. Core Learning Programs (4-Card Grid with Detailed Modal Overlays) */}
      <Programs />

      {/* 5. Online Enrollment Form & Dynamic Fee Calculator Panel */}
      <SPMBForm />

      {/* 6. Dynamic Gallery of Activity Photos with Lightbox Modal */}
      <Gallery />

      {/* 6b. Guru & Tenaga Pengajar Grid (Section I) */}
      <Teachers />

      {/* 6c. Sarana & Fasilitas Sekolah Grid (Section J) */}
      <Facilities />

      {/* 7. Frequently Asked Questions (FAQ) & Interactive Counselor Chatbot */}
      <Contact />

      {/* 8. Trust-Oriented Affiliated Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
