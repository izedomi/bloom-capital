import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import ReturnsCalculator from "@/components/ReturnsCalculator";
import ProjectCard from "@/components/ProjectCard";
import TestimonialsSection from "@/components/Testimonials";
import { projects } from "@/lib/data";

function StoreButtons() {
  return (
    <div className="btn-row" style={{ marginTop: 28 }}>
      <a href="#google-play" className="btn btn-store">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.6 2.2 L13.4 12 L3.6 21.8 Z" fill="#4285F4" />
          <path d="M3.6 2.2 L16.8 9.7 L13.4 12 Z" fill="#34A853" />
          <path d="M16.8 9.7 L20.7 12 L16.8 14.3 L13.4 12 Z" fill="#FBBC04" />
          <path d="M13.4 12 L16.8 14.3 L3.6 21.8 Z" fill="#EA4335" />
        </svg>
        <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1.1 }}>
          <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.02em" }}>GET IT ON</span>
          <span style={{ fontSize: 17 }}>Google Play</span>
        </span>
      </a>
      <a href="#app-store" className="btn btn-store">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="#fff">
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
        </svg>
        <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1.1 }}>
          <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.02em" }}>Download on the</span>
          <span style={{ fontSize: 17 }}>App Store</span>
        </span>
      </a>
    </div>
  );
}

const steps = [
  { title: "Choose a project", text: "Browse vetted renewable energy projects with the type, location, size, target and expected return." },
  { title: "Pick amount and term", text: "Choose how much to invest, for how long, and how you want to pay." },
  { title: "Confirm and track", text: "Accept the terms, pay, and follow your returns and the power produced in the app." },
];

const faqTeaser = [
  { q: "How much do I need to start?", a: "[Minimum amount and how payments work.]" },
  { q: "How do I get paid?", a: "[Payout schedule and where returns go.]" },
  { q: "What happens if a project underperforms?", a: "[Risk handling and investor protections.]" },
  { q: "Can I withdraw early?", a: "[Early exit rules.]" },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="rise" style={{ flex: "1 1 520px", minWidth: 0 }}>
          <div className="chip" style={{ background: "var(--green-100)", color: "var(--green-700)", padding: "6px 14px" }}>
            Renewable energy crowdfunding in Nigeria
          </div>
          <h1>Power the clean energy shift. Earn as it grows.</h1>
          <p>
            Back vetted solar, wind, biogas, hydro and mini-grid projects across Nigeria from small amounts, and earn
            returns as they generate power. Businesses get the capital to switch to renewable energy and repay over time.
          </p>
          <div className="btn-row">
            <Link href="/invest" className="btn btn-gold">Start investing</Link>
            <Link href="/business" className="btn btn-dark">Fund my energy project</Link>
          </div>
          <StoreButtons />
        </div>
        <HeroArt />
      </section>

      <section className="band-dark" aria-label="Bloom in numbers">
        <div className="wrap stats">
          <div><div className="stat-value">₦[X]m</div><div className="stat-label">raised for renewable energy projects</div></div>
          <div><div className="stat-value">[X] MW</div><div className="stat-label">of clean power installed</div></div>
          <div><div className="stat-value">[X]</div><div className="stat-label">investors on Bloom</div></div>
          <div><div className="stat-value">₦5,000</div><div className="stat-label">minimum to start [CONFIRM]</div></div>
        </div>
      </section>

      <section id="invest" className="wrap section split">
        <div>
          <div className="eyebrow">Returns calculator</div>
          <h2 className="h2" style={{ margin: "12px 0 16px" }}>See what your money could earn.</h2>
          <p className="lead">Pick an amount and how long you want to invest. Each project sets its own rate, and returns are not guaranteed.</p>
        </div>
        <ReturnsCalculator />
      </section>

      <section id="how" className="band-sand">
        <div className="wrap section">
          <h2 className="h2" style={{ marginBottom: 48, maxWidth: 640 }}>Investing in three steps.</h2>
          <div className="grid-auto">
            {steps.map((s, i) => (
              <div key={s.title} className="step-card">
                <div className="step-dot" aria-hidden="true">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="wrap section">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 40 }}>
          <h2 className="h2">Open projects</h2>
          <Link href="/projects" className="btn btn-outline">View all projects</Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} cta="Invest in this project" />)}
        </div>
      </section>

      <section id="business" style={{ padding: "0 24px" }}>
        <div className="promo">
          <div style={{ flex: "1 1 460px", minWidth: 0 }}>
            <div className="eyebrow" style={{ color: "var(--green-900)" }}>For businesses</div>
            <h2 className="h2" style={{ margin: "12px 0 16px" }}>Switch to clean power now. Pay back as you save.</h2>
            <p className="lead" style={{ color: "#2B2410" }}>
              Bloom funds the upfront cost of your renewable energy system, whether solar, wind, biogas, hydro or a
              mini-grid. You repay in instalments from what you save on diesel and grid power.
            </p>
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="promo-item">Flexible repayment terms</div>
            <div className="promo-item">Vetted installers and equipment</div>
            <div className="promo-item">Decision within [X] working days</div>
            <Link href="/business#apply" className="btn btn-dark" style={{ marginTop: 8 }}>Apply for funding</Link>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 96, paddingBottom: 32 }}>
        <h2 style={{ fontSize: "clamp(28px, 3.4vw, 40px)", margin: "0 0 32px", lineHeight: 1.1 }}>Your money, handled with care.</h2>
        <div className="grid-auto">
          <div className="trust-item"><h3>Regulated</h3><p>[Licence / regulator, e.g. SEC Nigeria registration number]</p></div>
          <div className="trust-item"><h3>Vetted projects</h3><p>Every project is checked for technical and credit risk before it lists.</p></div>
          <div className="trust-item"><h3>Clear risks</h3><p>Returns are not guaranteed and your capital is at risk. Read each project&apos;s risk summary.</p></div>
        </div>
      </section>

      <div style={{ height: 64 }} />
      <TestimonialsSection
        eyebrow="Real stories"
        title="Investors and businesses growing with Bloom."
        items={[
          { variant: "cream", quote: "[A real investor's words about earning from a project.]", person: "[Name]", role: "Investor · [City]", tag: "Investor" },
          { variant: "gold", quote: "[A real business owner's words about switching to clean power with Bloom.]", person: "[Name]", role: "[Business] · [City]", tag: "Business" },
        ]}
      />

      <section id="faq" className="wrap faq-layout" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <h2 className="h2" style={{ flex: "1 1 300px" }}>Questions</h2>
        <div className="faq-list" style={{ flex: "2 1 520px", minWidth: 0, display: "flex", flexDirection: "column" }}>
          {faqTeaser.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
          <Link href="/faq" style={{ marginTop: 20, fontWeight: 600 }}>See all questions</Link>
        </div>
      </section>
    </>
  );
}
