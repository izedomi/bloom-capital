"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/data";

export default function Gallery({ title, photos }: { title: string; photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const n = photos.length;

  const show = (i: number, el?: HTMLElement | null) => {
    lastTrigger.current = el ?? null;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, go]);

  const cur = open === null ? null : photos[open];

  return (
    <div className="gallery-wrap">
      <div className="gallery">
        {photos.slice(0, 5).map((p, i) => (
          <button key={p.src + i} type="button" aria-label={`Open photo ${i + 1}: ${p.label}`} onClick={(e) => show(i, e.currentTarget)}>
            <Image src={p.src} alt="" fill sizes={i === 0 ? "(max-width: 760px) 100vw, 600px" : "(max-width: 760px) 50vw, 300px"} preload={i === 0} />
          </button>
        ))}
      </div>
      {n > 1 ? (
        <button type="button" className="btn gallery-all" onClick={(e) => show(0, e.currentTarget)}>
          View all {n} photos
        </button>
      ) : null}

      {cur && open !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} photos`}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 15 }}>
              <strong>{title}</strong>
              <span style={{ color: "#9FB8AA" }}> · Photo {open + 1} of {n}</span>
            </div>
            <button ref={closeRef} type="button" className="round-btn ghost" aria-label="Close photos" onClick={close}>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
          <div className="lightbox-stage">
            <button type="button" className="round-btn" aria-label="Previous photo" onClick={() => go(-1)}>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <figure>
              <div className="lightbox-img">
                <Image src={cur.src} alt={cur.caption} fill sizes="100vw" />
              </div>
              <figcaption>{cur.caption}</figcaption>
            </figure>
            <button type="button" className="round-btn" aria-label="Next photo" onClick={() => go(1)}>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div className="thumbs">
            {photos.map((p, i) => (
              <button key={p.src + i} type="button" aria-label={`Show photo ${i + 1}: ${p.label}`} aria-current={i === open} onClick={() => setOpen(i)}>
                <Image src={p.src} alt="" fill sizes="88px" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
