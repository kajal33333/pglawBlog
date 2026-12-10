
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, X } from 'lucide-react';

export default function MenuBar({ isOpen, onClose }) {
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [lastVisitedMenu, setLastVisitedMenu] = useState(null);

  const toggleSubMenu = (menuKey) => {
    setLastVisitedMenu(menuKey);

    setExpandedMenu((previous) =>
      previous === menuKey ? null : menuKey
    );
  };

  // useEffect(() => {
  //   if (!isOpen) return;

  //   const handleEscape = (event) => {
  //     if (event.key === 'Escape') onClose();
  //   };

  //   const previousOverflow = document.body.style.overflow;
  //   document.body.style.overflow = 'hidden';

  //   document.addEventListener('keydown', handleEscape);

  //   return () => {
  //     document.removeEventListener('keydown', handleEscape);
  //     document.body.style.overflow = previousOverflow;
  //   };
  // }, [isOpen, onClose]);


  
useEffect(() => {
  if (!isOpen) return;

  const handleEscape = (event) => {
    if (event.key === 'Escape') onClose();
  };

  document.addEventListener('keydown', handleEscape);

  return () => {
    document.removeEventListener('keydown', handleEscape);
  };
}, [isOpen, onClose]);




  const closeMenu = () => {
    setExpandedMenu(null);
    setLastVisitedMenu(null);
    onClose();
  };

  const linkClass =
  "block px-6 py-4 m-0 font-['Open_Sans'] text-[15px] font-normal !text-black cursor-pointer transition-colors duration-200 hover:!text-[#a78700]";

  const dropdownClass =
    "bg-stone-50 py-2 m-0 space-y-1 text-[15px] font-['Open_Sans'] font-light !text-[#151515] border-t border-stone-200";

    const buttonClass =
    "w-full flex items-center m-0 justify-between gap-3 px-6 py-4 font-['Open_Sans'] text-[15px] font-normal !text-black cursor-pointer hover:bg-stone-50 hover:!text-[#a78700] text-left transition-colors";

  // Dotted border for the active or last-closed dropdown
  const RenderChevronIcon = ({ isExpanded, hasVisited }) => (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
        hasVisited
          ? 'border border-dashed border-stone-800'
          : 'border border-transparent'
      }`}
    >
      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-800 transition-colors">
        <ChevronDown
          className={`h-4 w-4 stroke-[1.5] transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </div>
    </div>
  );

  const hasVisitedBorder = (menuKey) =>
    expandedMenu === menuKey ||
    (expandedMenu === null && lastVisitedMenu === menuKey);

  // Remove the dotted border when clicking empty menu space
  const handleNavClick = (event) => {
    if (
      !event.target.closest('button') &&
      !event.target.closest('a')
    ) {
      setLastVisitedMenu(null);
    }
  };

  return (
    <>
      {/* BACKGROUND OVERLAY */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          isOpen
            ? 'visible opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
      />

      {/* RIGHT SIDE MENU */}
      <aside
        aria-hidden={!isOpen}
        aria-label="Main navigation"
        className={`fixed top-0 right-0 z-[70] flex h-dvh w-[min(92vw,457px)] flex-col overflow-hidden bg-white text-stone-800 shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* CLOSE BUTTON */}
        <div className="flex shrink-0 justify-end border-b border-stone-200 bg-white px-4 py-3">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="box-border flex h-9 w-9 cursor-pointer items-center justify-center bg-[rgb(167,135,0)] border-2 border-[rgb(239,213,104)] text-[rgba(255,255,255,0.6)] transition-all hover:opacity-90 active:scale-95"
          >
            <X className="h-5 w-5 stroke-[2]" />
          </button>
        </div>

        {/* NAVIGATION LINKS */}
        <nav
          onClick={handleNavClick}
          className="min-h-0 flex-1 m-0 overflow-y-auto divide-y  text-base"
        >
          {/* HOME */}
          <div>
  <Link
    href="https://www.denwabackwaterescape.com/"
    className="block px-6 py-4 font-['Open_Sans'] text-[15px] font-normal !text-black transition-colors hover:!text-[#a78700]"
    onClick={closeMenu}
  >
    Home
  </Link>
</div>

          {/* THE STAY */}
          <div>
            <button
              type="button"
              aria-expanded={expandedMenu === 'lodges'}
              onClick={() => toggleSubMenu('lodges')}
              className={buttonClass}
            >
              <span>The Stay</span>
              <RenderChevronIcon
                isExpanded={expandedMenu === 'lodges'}
                hasVisited={hasVisitedBorder('lodges')}
              />
            </button>

            {expandedMenu === 'lodges' && (
              <div className={dropdownClass}>
                <Link
                  href="https://www.denwabackwaterescape.com/resorts-in-satpura#cottages"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Cottage
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/resorts-in-satpura#treehouse"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Treehouse
                </Link>
              </div>
            )}
          </div>

          {/* ACTIVITIES */}
          <div>
            <button
              type="button"
              aria-expanded={expandedMenu === 'parks'}
              onClick={() => toggleSubMenu('parks')}
              className={buttonClass}
            >
              <span>Activities</span>
              <RenderChevronIcon
                isExpanded={expandedMenu === 'parks'}
                hasVisited={hasVisitedBorder('parks')}
              />
            </button>

            {expandedMenu === 'parks' && (
              <div className={dropdownClass}>
                <Link
                  href="https://www.denwabackwaterescape.com/activities-at-satpura-national-park#jeep-safari"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Jeep safari
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/activities-at-satpura-national-park#walk-in-the-core"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Walk in the core
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/activities-at-satpura-national-park#night-safari"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Night Safari
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/activities-at-satpura-national-park#canoe-ride"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Canoe Ride
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/activities-at-satpura-national-park#boat-cruise"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Boat Cruise
                </Link>
              </div>
            )}
          </div>

          {/* LEARN FROM PUGDUNDEE */}
          <div>
            <button
              type="button"
              aria-expanded={expandedMenu === 'programs'}
              onClick={() => toggleSubMenu('programs')}
              className={buttonClass}
            >
              <span>Learn from Pugdundee</span>
              <RenderChevronIcon
                isExpanded={expandedMenu === 'programs'}
                hasVisited={hasVisitedBorder('programs')}
              />
            </button>

            {expandedMenu === 'programs' && (
              <div className={dropdownClass}>
                <Link
                  href="https://www.denwabackwaterescape.com/wildlife-naturalist-courses-india#pronat"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  PRONAT for Professional
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/wildlife-naturalist-courses-india#anat"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  ANAT for Amateur
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/wildlife-naturalist-courses-india#ynat"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  YNAT for Children
                </Link>
              </div>
            )}
          </div>

          {/* OUR FOOD */}
          <div>
            {/* <Link
              href="https://www.denwabackwaterescape.com/our-sustainable-food-story"
              className="block px-6 py-4 text-stone-800 transition-colors font-['Open_Sans'] text-[15px] font-light"
              onClick={closeMenu}
            >
              Our Food
            </Link> */}
          </div>

          {/* UNIQUE EXPERIENCE */}
          <div>
            <button
              type="button"
              aria-expanded={expandedMenu === 'experience'}
              onClick={() => toggleSubMenu('experience')}
              className={buttonClass}
            >
              <span>Unique Experience</span>
              <RenderChevronIcon
                isExpanded={expandedMenu === 'experience'}
                hasVisited={hasVisitedBorder('experience')}
              />
            </button>

            {expandedMenu === 'experience' && (
              <div className={dropdownClass}>
                <Link
                  href="https://www.denwabackwaterescape.com/experiences-in-satpura#walk-camp"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Walking &amp; Mobile Camping
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/experiences-in-satpura#tawa-cruise"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Tawa Cruise
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/experiences-in-satpura#one-night-camp"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  One night joy camping
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/experiences-in-satpura#bush-dinner"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Bush dinner
                </Link>

                <Link
                  href="https://www.denwabackwaterescape.com/experiences-in-satpura#full-day-safari"
                  className={linkClass}
                  onClick={closeMenu}
                >
                  Full day safari
                </Link>
              </div>
            )}
          </div>

          {/* SUSTAINABILITY */}
          <div>
          <Link
  href="https://www.pugdundeesafaris.com/sustainability-at-pugdundee"
  className="block px-6 py-4 font-['Open_Sans'] text-[15px] font-normal !text-black transition-colors hover:!text-[#a78700]"
  onClick={closeMenu}
>
  Sustainability
</Link>
          </div>

          {/* BLOG */}
          <div>
            {/* <Link
              href="http://localhost:3000/blog"
              className="block px-6 py-4 text-stone-800 transition-colors font-['Open_Sans'] text-[15px] font-light"
              onClick={closeMenu}
            >
              Blog
            </Link> */}
          </div>

          {/* CONTACT US */}
          <div>
          <Link
  href="https://www.denwabackwaterescape.com/contact-us"
  className="block px-6 py-4 font-['Open_Sans'] text-[15px] font-normal !text-black transition-colors hover:!text-[#a78700]"
  onClick={closeMenu}
>
  Contact Us
</Link>
          </div>
        </nav>
      </aside>
    </>
  );
}
