import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ p, cta = "View project", headingLevel = "h3" }: { p: Project; cta?: string; headingLevel?: "h2" | "h3" }) {
  const done = p.pct >= 100;
  const Heading = headingLevel;
  return (
    <article className="card project-card">
      <div className="project-media" style={{ background: p.tint }}>
        <Image src={p.image} alt="" fill sizes="(max-width: 720px) 100vw, 400px" />
        <span className="chip" style={{ left: 16, background: "#fff" }}>{p.tag}</span>
        <span
          className="chip"
          style={{ right: 16, background: done ? "var(--green-900)" : "var(--gold)", color: done ? "var(--cream)" : "var(--green-900)" }}
        >
          {done ? "Fully funded" : "Open"}
        </span>
      </div>
      <div className="project-body">
        <div>
          <Heading style={{ fontSize: 21, margin: "0 0 4px" }}>{p.name}</Heading>
          <div className="muted" style={{ fontSize: 14 }}>{p.place}</div>
        </div>
        <div className="facts3">
          <div>Return<strong>[X]%</strong></div>
          <div>Term<strong>{p.term.replace(" months", " mo")}</strong></div>
          <div>Size<strong>{p.size}</strong></div>
        </div>
        <div className="progress" role="progressbar" aria-label="Funded" aria-valuenow={p.pct} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${Math.min(p.pct, 100)}%` }} />
        </div>
        <div className="row-between"><span>{p.pct}% funded</span><span>Target ₦[X]m</span></div>
        <Link href={`/projects/${p.slug}`} className="btn btn-dark">{cta}</Link>
      </div>
    </article>
  );
}
