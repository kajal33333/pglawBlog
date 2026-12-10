"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteContent } from "../data/siteContent";

export default function TeamCarousel() {
  const { members } = siteContent.team;
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(members.length);

  const getStep = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return first.offsetWidth + gap;
  };

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStep();
    const maxIndex = Math.max(
      0,
      Math.round((track.scrollWidth - track.clientWidth) / step)
    );
    setPages(maxIndex + 1);
    setActive(Math.min(maxIndex, Math.round(track.scrollLeft / step)));
  }, []);

  useEffect(() => {
    update();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const index = Math.max(0, Math.min(pages - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: index * getStep(), behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goTo(active - 1);
    if (e.key === "ArrowRight") goTo(active + 1);
  };

  return (
    <section className="tc" aria-label="Legal team">
      <style>{`
        .tc { padding: 64px 16px; }
        .tc-inner { max-width: 1152px; margin: 0 auto; }
        .tc-head { display: flex; align-items: center; justify-content: flex-end; gap: 16px; margin-bottom: 24px; }
        .tc-arrows { display: flex; gap: 8px; }
        .tc-arrow { width: 44px; height: 44px; border-radius: 50%; border: 1px solid #d1d5db; background: #fff; font-size: 22px; line-height: 1; cursor: pointer; transition: background .2s; }
        .tc-arrow:hover:not(:disabled) { background: #f3f4f6; }
        .tc-arrow:disabled { opacity: .4; cursor: not-allowed; }
        .tc-arrow:focus-visible, .tc-dot:focus-visible, .tc-track:focus-visible { outline: 2px solid #1f2937; outline-offset: 2px; }
        .tc-track { display: flex; gap: 24px; margin: 0; padding: 0 0 16px; list-style: none; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .tc-track::-webkit-scrollbar { display: none; }
        .tc-slide { flex: 0 0 100%; scroll-snap-align: start; }
        .tc-card { height: 100%; display: flex; flex-direction: column; overflow: hidden; border: 1px solid #e5e7eb; border-radius: 8px; background: #fff; }
        .tc-photo { aspect-ratio: 4 / 5; background: #f3f4f6; overflow: hidden; }
        .tc-photo img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
        .tc-body { display: flex; flex-direction: column; gap: 8px; padding: 20px; }
        .tc-name { margin: 0; font-size: 20px; font-weight: 600; }
        .tc-role { margin: 0; font-size: 14px; font-weight: 500; color: #4b5563; }
        .tc-bio { margin: 4px 0 0; font-size: 14px; line-height: 1.6; color: #374151; }
        .tc-dots { display: flex; justify-content: center; gap: 8px; margin-top: 16px; }
        .tc-dot { height: 10px; width: 10px; padding: 0; border: 0; border-radius: 999px; background: #d1d5db; cursor: pointer; transition: width .2s, background .2s; }
        .tc-dot[aria-current="true"] { width: 24px; background: #111827; }
        @media (min-width: 768px) {
          .tc { padding: 96px 16px; }
          .tc-slide { flex-basis: calc((100% - 24px) / 2); }
        }
        @media (min-width: 1024px) {
          .tc-slide { flex-basis: calc((100% - 48px) / 3); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .tc-track { scroll-behavior: smooth; }
        }
      `}</style>

      <div className="tc-inner">
        <div className="tc-head">
          <div className="tc-arrows">
            <button type="button" className="tc-arrow" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous team members">‹</button>
            <button type="button" className="tc-arrow" onClick={() => goTo(active + 1)} disabled={active >= pages - 1} aria-label="Next team members">›</button>
          </div>
        </div>

        <ul
          ref={trackRef}
          className="tc-track"
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Legal team members"
          onKeyDown={onKeyDown}
        >
          {members.map((m, i) => (
            <li key={m.id} className="tc-slide" aria-roledescription="slide" aria-label={`${i + 1} of ${members.length}`}>
              <article className="tc-card">
                <div className="tc-photo">
                  <img src={m.imageSrc} alt={m.name} loading="lazy" />
                </div>
                <div className="tc-body">
                  <h3 className="tc-name">{m.name}</h3>
                  <p className="tc-role">{m.designation.trim()}</p>
                  <p className="tc-bio">{m.bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="tc-dots" role="group" aria-label="Choose position">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              className="tc-dot"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
            />
          ))}
        </div>
      </div>
    </section>
  );
}