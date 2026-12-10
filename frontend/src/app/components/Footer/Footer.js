


'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, ChevronDown, X } from 'lucide-react';

const BASE_URL = 'https://www.pugdundeesafaris.com';

export default function Footer() {
  // State to track which section is open on mobile
  const [openMobileSection, setOpenMobileSection] = useState(null);

  const toggleMobileSection = (section) => {
    setOpenMobileSection((prev) => (prev === section ? null : section));
  };

  // 1. Wildlife Lodges
  const wildlifeLodges = [
    { label: 'Kings Lodge - Bandhavgarh', path: '/wildlife-resort-in-bandhavgarh-national-park' },
    { label: 'Tree House Hideaway - Bandhavgarh', path: '/tree-house-resort-in-bandhavgarh' },
    { label: 'Kanha Earth Lodge - Kanha', path: '/wildlife-resort-in-kanha' },
    { label: 'Pench Tree Lodge - Pench', path: '/wildlife-resort-in-pench' },
    { label: 'Denwa Backwater Escape - Satpura', path: '/wildlife-resort-in-satpura' },
    { label: 'Ken River Lodge - Panna', path: '/wildlife-resort-in-panna' },
    { label: 'Waghoba Eco Lodge - Tadoba', path: '/wildlife-resort-in-tadoba' },
  ];

  // 2. National Parks
  const nationalParks = [
    { label: 'Satpura National Park', path: '/satpura-national-park' },
    { label: 'Pench National Park', path: '/pench-national-park' },
    { label: 'Panna National Park', path: '/panna-national-park' },
    { label: 'Tadoba National Park', path: '/tadoba-national-park' },
    { label: 'Bandhavgarh National Park', path: '/bandhavgarh-national-park' },
    { label: 'Kanha National Park', path: '/kanha-national-park' },
  ];

  // 3. Exclusive Wildlife Experiences
  const wildlifeExperiences = [
    { label: 'Walking Safari & Mobile Camping', path: '/walking-safari-in-india' },
    { label: 'Cycling Safari & Camping', path: '/cycling-tours-india' },
    { label: 'Photographers Special', path: '/tiger-photography-tours-in-india' },
  ];

  // 4. Safari Programs
  const safariPrograms = [
    { label: 'Tiger Safari India', path: '/tiger-safari-in-india' },
    { label: 'Walking Safari in India', path: '/walking-safari-in-india' },
    { label: 'Tiger Safari in Satpura', path: '/tiger-safari-in-satpura' },
    { label: 'Tiger Safari in Bandhavgarh', path: '/tiger-safari-in-bandhavgarh' },
    { label: 'Luxury Tiger Safari in India', path: '/luxury-tiger-safari-in-india' },
    { label: 'Kanha Tiger safari', path: '/tiger-safari-in-kanha' },
    { label: 'Jungle Safari in India', path: '/jungle-safari-india' },
    { label: 'Tiger Tour in India', path: '/tiger-tour-india' },
    { label: 'India Birding Tour', path: '/india-birding-tour' },
  ];

  // 5. Learn with Pugdundee
  const learnLinks = [
    { label: 'Professional Naturalist Training', path: '/naturalist-training-course-india' },
    { label: 'Amateur Naturalist Training', path: '/naturalist-training-program' },
    { label: 'Young Naturalist Training', path: '/young-naturalist-training-program' },
  ];

  const getFullUrl = (path) => `${BASE_URL}${path}`;

  // Reusable Mobile Layout (Exact match to screenshot)
  const renderMobileSection = (title, links, sectionId) => {
    const isOpen = openMobileSection === sectionId;

    return (
      <div className="md:hidden border-b border-[#454545]/30 pb-3">
        {/* Mobile Header Button */}
        <button
          type="button"
          onClick={() => toggleMobileSection(sectionId)}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span className="text-[18px] font-['Open_Sans'] font-medium text-[#151515]">
            {title}
          </span>
          
          {/* If open, show X icon. If closed, show ChevronDown */}
          {isOpen ? (
            <div className="flex h-6 w-6 items-center justify-center border-2 border-black bg-transparent text-black">
              <X className="h-4 w-4" strokeWidth={3} />
            </div>
          ) : (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#1A1817]" />
          )}
        </button>

        {/* White Box Links (Only visible when open) */}
        {isOpen && (
          <div className="mt-3 flex w-full flex-col bg-white shadow-sm">
            {links.map((item) => (
              <Link
                key={item.path}
                href={getFullUrl(item.path)}
                className="border-b border-gray-200 px-4 py-3 text-[13.68px] font-medium text-[#151515] transition-colors hover:bg-gray-50 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Reusable Desktop Layout (No changes)
  const renderDesktopSection = (title, links, extraClass = '', fontWeight = 'font-normal') => (
    <div className={`hidden md:block ${extraClass}`}>
      <div className="mb-4">
        <span className="text-[18px] font-['Open_Sans'] font-medium tracking-wider text-[#1A1817]">
          {title}
        </span>
      </div>
      <ul className={`space-y-1 text-[15px] ${fontWeight} leading-5 text-[#151515]`}>
        {links.map((item) => (
          <li key={item.path}>
            <Link
  href={getFullUrl(item.path)}
  className="transition-colors duration-200 hover:!text-[#a78700]"
>
  {item.label}
</Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="w-full bg-[#FFF8E0] p-[6%_4%_34px_22px] text-[#2C2724]">
      <div className="mx-auto w-full px-2 sm:px-6 lg:px-12 xl:px-16">

        {/* TOP SECTION */}
        <div className="mb-6 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2 md:gap-y-5 lg:grid-cols-4 xl:gap-x-16">

          {/* COLUMN 1: WILDLIFE LODGES */}
          <div className="min-w-0 md:border-0 md:pb-0">
            {renderMobileSection('Our Wildlife Lodges', wildlifeLodges, 'lodges')}
            {renderDesktopSection('Our Wildlife Lodges', wildlifeLodges)}
          </div>

          {/* COLUMN 2: NATIONAL PARKS & EXPERIENCES */}
          <div className="min-w-0 space-y-2 md:space-y-5 flex flex-col gap-2">
            <div className="md:border-0 md:pb-0">
              {renderMobileSection('National Parks', nationalParks, 'parks')}
              {renderDesktopSection('National Parks', nationalParks)}
            </div>

            <div className="md:border-0 md:pb-0">
              {renderMobileSection('Exclusive Wildlife Experiences', wildlifeExperiences, 'experiences')}
              {renderDesktopSection('Exclusive Wildlife Experiences', wildlifeExperiences, 'font-medium')}
            </div>
          </div>

          {/* COLUMN 3: SAFARI PROGRAMS & LEARNING */}
          <div className="min-w-0 space-y-2 md:space-y-5 flex flex-col gap-2">
            <div className="md:border-0 md:pb-0">
              {renderMobileSection('Safari Programs', safariPrograms, 'safari')}
              {renderDesktopSection('Safari Programs', safariPrograms, '', 'font-medium')}
            </div>

            <div className="md:border-0 md:pb-0">
  {renderMobileSection('Learn with Pugdundee', learnLinks, 'learn')}
  {renderDesktopSection('Learn with Pugdundee', learnLinks, 'font-medium')}
</div>
          </div>

          {/* COLUMN 4: CONTACT DETAILS (Unchanged from your original) */}
          <div className="min-w-0 space-y-5">
            {/* DIRECT GUESTS */}
            <div className="border-b border-[#454545]/30 pb-3 md:border-0 md:pb-0">
              <h4 className="mb-3 text-[18px] font-['Open_Sans'] font-medium uppercase tracking-wider text-[#1A1817]">
                Direct Guests
              </h4>

              <div className="block">
                <ul className="space-y-2 text-[13px] font-medium leading-5 text-[#2C2724]">
                  <li className="flex items-start gap-2">
                    <Mail className="mt-1 h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <a href="mailto:enquiry@pugdundeesafaris.com" className="break-words transition-colors hover:text-[#C69214]">
                      enquiry@pugdundeesafaris.com
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <Mail className="mt-1 h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <a href="mailto:sales@pugdundeesafaris.com" className="break-words transition-colors hover:text-[#C69214]">
                      sales@pugdundeesafaris.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <a href="tel:+911140146400" className="transition-colors hover:text-[#C69214]">
                      +91-11-40146400
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <a href="tel:+911140132103" className="transition-colors hover:text-[#C69214]">
                      +91-11-40132103
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* B2B PARTNERS */}
            <div className="border-b border-[#454545]/30 pb-3 md:border-0 md:pb-0">
              <h4 className="mb-3 text-[18px] font-['Open_Sans'] font-medium uppercase tracking-wider text-[#1A1817]">
                Tour Operators/B2B Partners:
              </h4>

              <div className="block">
                <div className="flex flex-col gap-3 text-[15px] font-medium leading-5 text-[#2C2724]">
                  <a href="tel:01242570404" className="flex items-center gap-2 transition-colors hover:text-[#C69214]">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <span>0124-2570-404</span>
                  </a>
                  <a href="tel:+919810383711" className="flex items-center gap-2 transition-colors hover:text-[#C69214]">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <span>+91 - 9810 383711</span>
                  </a>
                  <a href="mailto:reservation@pugdundeesafaris.com" className="flex items-start gap-2 transition-colors hover:text-[#C69214]">
                    <Mail className="mt-1 h-3.5 w-3.5 shrink-0 text-[#1A1817]" />
                    <span className="break-all">reservation@pugdundeesafaris.com</span>
                  </a>

                  {/* SOCIAL ICONS */}
                  <div className="flex w-full items-center justify-start gap-4 pt-1 text-[#1A1817]">
                    <a href="#" aria-label="Facebook" className="transition-colors hover:text-[#C69214]">
                      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                      </svg>
                    </a>
                    <a href="#" aria-label="YouTube" className="transition-colors hover:text-[#C69214]">
                      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" />
                      </svg>
                    </a>
                    <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-[#C69214]">
                      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 100 4 2 2 0 000-4z" />
                      </svg>
                    </a>
                    <a href="#" aria-label="Instagram" className="transition-colors hover:text-[#C69214]">
                      <svg className="h-5 w-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="pt-6 text-center font-['Open_Sans'] text-[15px] font-medium text-[#2C2724] md:pt-[4%]">
          © Copyright 2026{' '}
          <span className="font-bold text-[#1A1817]">
            Denwa Backwater Escape
          </span>
          . All Rights Reserved
        </div>
      </div>
    </footer>
  );
}