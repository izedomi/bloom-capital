import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import TestimonialsSection from "@/components/Testimonials";
import { getProject, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.place} · ${p.summary}. ${p.pct}% funded.`,
    openGraph: { images: [{ url: p.image }] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const done = p.pct >= 100;
  const isKano = p.slug === "kano-market-solar-mini-grid";

  return (
    <>
      <section className="wrap" style={{ paddingTop: 32 }}>
        <nav aria-label="Breadcrumb" className="muted" style={{ fontSize: 14 }}>
          <Link href="/projects">Projects</Link> / {p.name}
        </nav>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, margin: "16px 0 24px" }}>
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              <span className="chip" style={{ background: "var(--green-100)", color: "var(--green-700)" }}>{p.tag}</span>
              <span className="chip" style={{ background: done ? "var(--green-900)" : "var(--gold)", color: done ? "var(--cream)" : "var(--green-900)" }}>
                {done ? "Fully funded" : "Open"}
              </span>
            </div>
            <h1 style={{ fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, margin: 0 }}>{p.name}</h1>
            <div className="muted" style={{ fontSize: 16, marginTop: 8 }}>{p.place} · {p.summary}</div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <Gallery title={p.name} photos={p.photos} />
      </section>

      <section className="wrap detail-layout">
        <div className="detail-main">
          <div>
            <h2>About this project</h2>
            <p className="lead">
              [Describe the site, who it serves, what the system replaces (for example diesel generators) and how
              repayments are funded from the savings.]
            </p>
          </div>
          <div>
            <h2>Key facts</h2>
            <dl className="facts">
              <div><dt>Energy type</dt><dd>{p.energy}</dd></div>
              <div><dt>Capacity</dt><dd>{p.size}</dd></div>
              <div><dt>Term</dt><dd>{p.term}</dd></div>
              <div><dt>Expected return</dt><dd>[X]% a year</dd></div>
              <div><dt>Payouts</dt><dd>[Monthly / quarterly]</dd></div>
              <div><dt>Installer</dt><dd>[Installer name]</dd></div>
            </dl>
          </div>
          <div>
            <h2>Impact</h2>
            <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 12 }}>
              <div className="card" style={{ borderRadius: 18, padding: 20 }}><div style={{ font: "700 28px var(--font-display)" }}>[X] t</div><div className="muted" style={{ fontSize: 14 }}>CO₂ avoided a year</div></div>
              <div className="card" style={{ borderRadius: 18, padding: 20 }}><div style={{ font: "700 28px var(--font-display)" }}>[X] L</div><div className="muted" style={{ fontSize: 14 }}>diesel replaced a year</div></div>
              <div className="card" style={{ borderRadius: 18, padding: 20 }}><div style={{ font: "700 28px var(--font-display)" }}>[X]</div><div className="muted" style={{ fontSize: 14 }}>{p.impactLabel}</div></div>
            </div>
          </div>
          <div style={{ background: "var(--gold-soft)", borderRadius: 20, padding: 28 }}>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>Risks</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "var(--body)" }}>
              Returns are not guaranteed and you could lose some or all of your money. [Summarise this project&apos;s main
              risks: repayment, equipment, site and currency risk, and how each is managed.]
            </p>
          </div>
          <div>
            <h2>Documents</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Investment terms", "Technical assessment", "Risk summary"].map((d) => (
                <a key={d} href="#documents" className="card doc-link" style={{ borderRadius: 14 }}>
                  <span style={{ fontWeight: 600 }}>{d}</span><span className="muted">PDF</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Updates</h2>
            <ol className="timeline">
              <li><div className="muted" style={{ fontSize: 13 }}>[Date]</div><div style={{ fontWeight: 600 }}>Project listed and open for investment</div></li>
              <li><div className="muted" style={{ fontSize: 13 }}>[Date]</div><div style={{ fontWeight: 600 }}>Site survey completed</div></li>
            </ol>
          </div>
        </div>

        <aside className="card detail-aside" aria-label="Invest in this project">
          <div className="muted" style={{ fontSize: 13 }}>Expected return</div>
          <div style={{ font: "700 40px var(--font-display)", marginTop: -12 }}>[X]% p.a.</div>
          <div className="progress" style={{ height: 10 }} role="progressbar" aria-label="Funded" aria-valuenow={p.pct} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${Math.min(p.pct, 100)}%` }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
            <span><strong>₦[X]m</strong> raised</span><span className="muted">of ₦[X]m</span>
          </div>
          <div className="row-between" style={{ fontSize: 14 }}><span>[X] investors</span><span>{done ? "Closed" : "[X] days left"}</span></div>
          <div style={{ borderTop: "1px solid #ECE9E0", paddingTop: 16 }}>
            <label htmlFor="amt" className="label" style={{ marginBottom: 8 }}>Amount to invest</label>
            <input id="amt" type="text" inputMode="numeric" placeholder="₦50,000" className="input" style={{ minHeight: 52, borderRadius: 14, font: "600 18px var(--font-body)" }} disabled={done} />
            <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>Minimum ₦5,000 [CONFIRM]</div>
          </div>
          {done ? (
            <Link href="/projects" className="btn btn-dark">See open projects</Link>
          ) : (
            <a href="#invest" className="btn btn-gold">Invest now</a>
          )}
          <div className="muted" style={{ fontSize: 12, lineHeight: 1.5 }}>
            Your capital is at risk. Read the investment terms and risk summary before you invest.
          </div>
        </aside>
      </section>

      <TestimonialsSection
        eyebrow="Voices from this project"
        title={isKano ? "What traders and investors say about the Kano mini-grid." : `What people say about the ${p.name}.`}
        items={[
          isKano
            ? { variant: "cream", quote: "[A real Kano market trader's words about what reliable power has changed for their shop.]", person: "[Name]", role: "[Shop] · Kano market", tag: "Trader" }
            : { variant: "cream", quote: "[A real person served by this project on what reliable power has changed.]", person: "[Name]", role: `[Role] · ${p.place.split(",")[0]}`, tag: "Community" },
          { variant: "gold", quote: "[A real investor's words about why they backed this project.]", person: "[Name]", role: "Investor · [City]", tag: "Investor" },
        ]}
      />
    </>
  );
}
