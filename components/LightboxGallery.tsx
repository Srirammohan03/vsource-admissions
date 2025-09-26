"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* =========================================================
   Types
========================================================= */
export type Certificate = {
  src: string;
  alt?: string | null;
  caption?: string | null;
};

export type LightboxGalleryProps = {
  headlinePrefix?: string | null;
  headlineAccent?: string | null;
  sub1?: string | null;
  sub2?: string | null;
  certificates?: Certificate[] | null; // optional; falls back to DEFAULT_CERTIFICATES
};

/* =========================================================
   Utils
========================================================= */
function isNonEmpty(s: unknown): s is string {
  return typeof s === "string" && s.trim().length > 0;
}

/* =========================================================
   Local images (EDIT HERE if you want to keep images in this file)
========================================================= */
const DEFAULT_CERTIFICATES: Certificate[] = [
  { src: "/images/cert/cert1.jpg", alt: "Certificate 1" },
  { src: "/images/cert/cert2.jpg", alt: "Certificate 2" },
  { src: "/images/cert/cert3.jpg", alt: "Certificate 3" },
  { src: "/images/cert/cert4.jpg", alt: "Certificate 4" },
  { src: "/images/cert/cert5.jpg", alt: "Certificate 5" },
  { src: "/images/cert/cert6.jpg", alt: "Certificate 6" },
  { src: "/images/cert/cert7.jpg", alt: "Certificate 7" },
  { src: "/images/cert/cert8.jpg", alt: "Certificate 8" },
  { src: "/images/cert/cert9.jpg", alt: "Certificate 9" },
];

/* =========================================================
   Component
========================================================= */
export default function LightboxGallery(props: LightboxGalleryProps) {
  const { headlinePrefix, headlineAccent, sub1, sub2, certificates } = props ?? {};

  const titlePrefix = isNonEmpty(headlinePrefix) ? headlinePrefix : "World Class";
  const titleAccent = isNonEmpty(headlineAccent) ? headlineAccent : "Medical Universities";
  const line1 = isNonEmpty(sub1) ? sub1 : "REGISTRATIONS, INCORPORATIONS";
  const line2 = isNonEmpty(sub2) ? sub2 : "AGREEMENTS, COLLABORATIONS";

  const propItems = Array.isArray(certificates) ? certificates.filter(Boolean) : null;
  const items: Certificate[] =
    propItems && propItems.length > 0 ? propItems : DEFAULT_CERTIFICATES;

  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1); // 1 to 4
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const openAt = (i: number) => {
    setActiveIdx(i);
    setZoom(1);
    // scroll viewport back to top/left on open
    requestAnimationFrame(() => {
      if (viewportRef.current) viewportRef.current.scrollTo({ top: 0, left: 0 });
    });
  };
  const close = () => setActiveIdx(null);
  const prev = () =>
    setActiveIdx((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
  const next = () =>
    setActiveIdx((i) => (i === null ? 0 : (i + 1) % items.length));

  const active = activeIdx === null ? null : items[activeIdx];

  // Keyboard controls
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (activeIdx === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx]);

  return (
    <section className="w-full ">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col items-start gap-4">
          {/* <div className="inline-flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-2 shadow-sm ring-1 ring-black/5">
            <span className="h-5 w-1.5 rounded-full bg-red-600" />
            <p className="text-sm font-medium tracking-wide text-neutral-600">
              Accreditations & Partnerships
            </p>
          </div> */}

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight ">
            <span className="text-neutral-900">{titlePrefix} </span>
            <span className="text-red-600">
              {titleAccent}
            </span>
          </h1>

          <div className="mt-4 grid gap-2 text-sm sm:text-base font-semibold tracking-wide text-neutral-700">
            {isNonEmpty(line1) && (
              <div className="flex items-center gap-3">
                <span className="h-5 w-1.5 rounded-full bg-red-600" />
                <p className="uppercase">{line1}</p>
              </div>
            )}
            {isNonEmpty(line2) && (
              <div className="flex items-center gap-3">
                <span className="h-5 w-1.5 rounded-full bg-red-600" />
                <p className="uppercase">{line2}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grid – consistent 3:2 cards to harmonize orientations */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-10">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center text-sm text-neutral-500">
            No certificates to display yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => openAt(idx)}
                className="group relative overflow-hidden rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
                aria-label={`Open certificate ${idx + 1}`}
              >
                {/* Soft inset frame */}
                <div className="rounded-xl bg-neutral-100 p-2 ring-1 ring-neutral-200">
                  <div className="relative w-full aspect-[3/2] overflow-hidden rounded-lg bg-white">
                    <Image
                      src={c.src}
                      alt={isNonEmpty(c.alt) ? c.alt! : `Certificate ${idx + 1}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </div>

                {/* Caption (optional) */}
                {isNonEmpty(c.caption) && (
                  <p className="mt-3 line-clamp-2 text-sm text-neutral-600">{c.caption}</p>
                )}

                {/* Hover hint */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="rounded-full bg-black/50 px-3 py-1 text-xs text-white">
                    View
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-6xl rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Toolbar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b bg-white/95 px-3 py-2">
              {/* <button
                className="rounded-full border px-3 py-1 text-sm"
                onClick={prev}
                aria-label="Previous"
              >
                ◀ Prev
              </button> */}
              {/* left spacer to keep center alignment when prev is commented */}
              <div className="w-[72px]" aria-hidden />
              <div className="flex items-center gap-2">
                <button
                  className="rounded-full border px-3 py-1 text-sm"
                  onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                  aria-label="Zoom out"
                >
                  −
                </button>
                <span className="min-w-[3ch] text-center text-sm text-neutral-600">
                  {zoom.toFixed(2)}×
                </span>
                <button
                  className="rounded-full border px-3 py-1 text-sm"
                  onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))}
                  aria-label="Zoom in"
                >
                  ＋
                </button>
              </div>
              {/* <button
                className="rounded-full border px-3 py-1 text-sm"
                onClick={next}
                aria-label="Next"
              >
                Next ▶
              </button> */}
              {/* right-side CLOSE ICON (enabled) */}
              <button
                onClick={close}
                aria-label="Close"
                title="Close"
                className="rounded-full border px-3 py-1 text-sm"
              >
                ✕
              </button>
            </div>

            {/* Viewport – scrollable when zoomed */}
            <div
              ref={viewportRef}
              className="relative max-h-[80vh] overflow-auto bg-neutral-50 p-4"
            >
              <div className="mx-auto flex w-full max-w-[2000px] items-center justify-center">
                {/* Use <img> so zoom works by width without clipping */}
                <img
                  src={active.src}
                  alt={isNonEmpty(active.alt) ? active.alt! : "Certificate"}
                  className="block h-auto max-w-full"
                  style={{
                    // enlarge by width so user can scroll to pan
                    width: `${zoom * 50}%`,
                    maxWidth: "none",
                  }}
                />
              </div>
            </div>

            {/* Close (overlay) */}
            {/* <button
              onClick={close}
              className="absolute right-3 top-3 rounded-full bg-black/80 px-3 py-1.5 text-xs font-medium text-white shadow hover:bg-black"
            >
              Close
            </button> */}

            {/* Side overlay nav buttons (helpful on large screens) */}
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white hover:bg-black"
            >
              ◀
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white hover:bg-black"
            >
              ▶
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// Also export a named version
export { LightboxGallery };
