import type { Metadata } from "next";
import Link from "next/link";
import ReturnsCalculator from "@/components/ReturnsCalculator";
import TestimonialsSection from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Invest",
  description: "Invest in vetted solar, wind, biogas, hydro and mini-grid projects across Nigeria from small amounts.",
};

const benefits = [
  { title: "Earn returns", text: "Projects repay from the energy savings they create, and you receive your share as payouts." },
  { title: "Make an impact", text: "Each naira helps clinics, schools, farms and markets swap diesel for clean power." },
  { title: "Start small, spread out", text: "Begin with a small amount and spread it across several projects and energy types." },
];

const steps = [
  { title: "Sign up and verify", text: "Create an account in the app or online and verify your identity." },
  { title: "Choose a project", text: "Compare energy type, location, term, expected return and risks." },
  { title: "Invest", text: "Pick an amount and term, accept the terms and pay." },
  { title: "Get paid", text: "Receive payouts and follow each project's progress and impact." },
];

export default function InvestPage() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 80, paddingBottom: 64, maxWidth: 900, textAlign: "center" }}>
        <div className="eyebrow">For investors</div>
        <h1 style={{ fontSize: "clamp(40px, 5.5vw, 68px)", lineHeight: 1.03, margin: "16px 0 20px", textWrap: "balance" }}>
          Grow your money with Nigeria&apos;s clean energy.
        </h1>
        <p className="lead" style={{ fontSize: 19, margin: "0 auto 32px", maxWidth: 640 }}>
          Invest in vetted solar, wind, biogas, hydro and mini-grid projects from ₦5,000 [CONFIRM], and earn returns as
          they produce power.
        </p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/projects" className="btn btn-gold">Browse projects</Link>
          <a href="#start" className="btn btn-dark">Create an account</a>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="grid-auto">
          {benefits.map((b) => (
            <div key={b.title} style={{ background: "var(--green-900)", borderRadius: 22, padding: 32 }}>
              <h2 style={{ fontSize: 24, margin: "0 0 10px", color: "var(--gold)" }}>{b.title}</h2>
              <p style={{ margin: 0, lineHeight: 1.6, color: "var(--on-dark)" }}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band-sand">
        <div className="wrap section">
          <h2 className="h2" style={{ marginBottom: 40 }}>How investing works</h2>
          <ol className="grid-auto" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {steps.map((s, i) => (
              <li key={s.title} className="step-card">
                <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <div className="eyebrow">Returns calculator</div>
          <h2 className="h2" style={{ margin: "12px 0 16px" }}>See what your money could earn.</h2>
          <p className="lead">Choose an amount, a duration and an expected ROI. Each project sets its own rate, and returns are not guaranteed.</p>
        </div>
        <ReturnsCalculator />
      </section>

      <TestimonialsSection
        eyebrow="Investor stories"
        title="Hear from people already investing with Bloom."
        items={[
          { variant: "cream", quote: "[A real investor's words about their first payout from a project.]", person: "[Name]", role: "Investor · [City]", tag: "Investor" },
          { variant: "gold", quote: "[A real investor's words about spreading their money across several projects.]", person: "[Name]", role: "Investor · [City]", tag: "Investor" },
        ]}
      />

      <section id="start" className="wrap section">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          <div className="card" style={{ flex: "1 1 380px", padding: 32 }}>
            <h2 style={{ fontSize: 26, margin: "0 0 12px" }}>Returns and payouts</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "var(--body)" }}>
              [How returns are calculated, the payout schedule, where payouts go (wallet or bank account), fees, and tax.]
            </p>
          </div>
          <div id="risk" style={{ flex: "1 1 380px", background: "var(--gold-soft)", borderRadius: 22, padding: 32 }}>
            <h2 style={{ fontSize: 26, margin: "0 0 12px" }}>Understand the risks</h2>
            <p style={{ margin: 0, lineHeight: 1.7, color: "var(--body)" }}>
              Your capital is at risk and returns are not guaranteed. Projects can be delayed or repay late, and you may
              not be able to withdraw early. Only invest money you can leave in for the full term.{" "}
              <a href="#risk-disclosure">Read the risk disclosure</a>.
            </p>
          </div>
        </div>
        <div className="cta-panel" style={{ marginTop: 48 }}>
          <h2 style={{ maxWidth: 560 }}>Ready to back your first project?</h2>
          <Link href="/projects" className="btn btn-gold">See open projects</Link>
        </div>
      </section>
    </>
  );
}
