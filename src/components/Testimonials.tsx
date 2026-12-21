import Image from "next/image";
import type { Testimonial as T } from "@/lib/data";

function initialsOf(name: string) {
  const words = name.replace(/[[\]]/g, "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
}

function QuoteMark() {
  return (
    <svg width="48" height="36" viewBox="0 0 48 36" aria-hidden="true" style={{ flex: "none" }}>
      <path
        d="M0 36V20C0 8.5 6 1.5 18 0l2 6c-6.5 1.6-9.6 5.4-10 10h9v20H0Zm28 0V20C28 8.5 34 1.5 46 0l2 6c-6.5 1.6-9.6 5.4-10 10h9v20H28Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** One testimonial card. Reused on every page. */
export function TestimonialCard({ variant, quote, person, role, tag, photo }: T) {
  return (
    <figure className={`testimonial testimonial-${variant}`}>
      <div className="testimonial-top" style={{ color: variant === "gold" ? "var(--green-900)" : "var(--gold)" }}>
        <QuoteMark />
        <span className="testimonial-tag">{tag}</span>
      </div>
      <blockquote>{quote}</blockquote>
      <figcaption>
        <div className="avatar">
          {photo ? (
            <Image src={photo} alt="" fill sizes="56px" style={{ objectFit: "cover" }} />
          ) : (
            <span aria-hidden="true">{initialsOf(person)}</span>
          )}
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="person">{person}</div>
          <div className="role">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

/** The dark band with a heading and two or more testimonial cards. */
export default function TestimonialsSection({
  eyebrow,
  title,
  items,
  id = "stories",
}: {
  eyebrow: string;
  title: string;
  items: T[];
  id?: string;
}) {
  return (
    <section id={id} className="band-dark" aria-labelledby={`${id}-title`}>
      <div className="wrap section">
        <div style={{ maxWidth: 680, marginBottom: 48 }}>
          <div className="eyebrow eyebrow-gold">{eyebrow}</div>
          <h2 id={`${id}-title`} className="h2" style={{ marginTop: 12, color: "var(--cream)" }}>
            {title}
          </h2>
        </div>
        <div className="testimonials-grid">
          {items.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
