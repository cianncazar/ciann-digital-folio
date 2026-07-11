"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface GalleryImage {
  id: string;
  image_url: string;
  alt_text: string | null;
  caption: string | null;
}

interface GalleryViewerProps {
  images: GalleryImage[];
  projectTitle: string;
}

export function GalleryViewer({ images, projectTitle }: GalleryViewerProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = (index: number) => setActiveIndex(index);
  const close = () => setActiveIndex(null);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, prev, next]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeIndex]);

  const active = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      {/* Masonry grid — even indices in left column, odd in right → left-to-right reading order */}
      <div className="flex gap-4">
        {[images.filter((_, i) => i % 2 === 0), images.filter((_, i) => i % 2 === 1)].map(
          (col, colIdx) => (
            <div key={colIdx} className="flex flex-1 flex-col gap-4">
              {col.map((img) => {
                const i = images.indexOf(img);
                return (
                  <button
                    key={img.id}
                    onClick={() => open(i)}
                    className="group overflow-hidden rounded-xl border border-portfolio-accent/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent"
                    aria-label={`View image ${i + 1}: ${img.alt_text ?? projectTitle}`}
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={img.image_url}
                        alt={img.alt_text ?? projectTitle}
                        width={800}
                        height={600}
                        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/30">
                        <svg
                          className="h-8 w-8 text-white opacity-0 drop-shadow-lg transition-opacity duration-200 group-hover:opacity-100"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0zm-3-3v6m-3-3h6" />
                        </svg>
                      </div>
                    </div>
                    {img.caption && (
                      <p className="p-2 text-xs text-portfolio-textMuted">{img.caption}</p>
                    )}
                  </button>
                );
              })}
            </div>
          )
        )}
      </div>

      {/* Lightbox */}
      {active !== null && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={close}
          />

          {/* Close button */}
          <button
            onClick={close}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close image viewer"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute left-4 top-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs text-white">
            {activeIndex + 1} / {images.length}
          </div>

          {/* Prev arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Previous image"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Next image"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Image + caption */}
          <div className="relative z-10 flex max-h-[90vh] max-w-5xl flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <div className="relative max-h-[80vh] w-full overflow-hidden rounded-xl">
              <Image
                key={active.id}
                src={active.image_url}
                alt={active.alt_text ?? projectTitle}
                width={1200}
                height={800}
                className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
                priority
              />
            </div>
            {active.caption && (
              <p className="text-center text-sm text-white/70">{active.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
