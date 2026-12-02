/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  detailedDescription: string;
  activities: string[];
  schedule: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'semua' | 'kegiatan-harian' | 'mpls' | 'acara-tahunan';
  imageUrl: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  parentName: string;
  childName: string;
  relation: string; // 'Ibu' | 'Ayah'
  comment: string;
  avatarUrl: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface EnrollmentForm {
  parentName: string;
  whatsapp: string;
  childName: string;
  childAge: number;
  programChoice: string;
  isMuhammadiyahMember: boolean;
  notes?: string;
}

export interface FeeCalculation {
  baseFee: number;
  uniformFee: number;
  bookFee: number;
  monthlySPP: number;
  discount: number;
  totalFirstPayment: number;
}
