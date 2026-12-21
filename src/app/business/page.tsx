import type { Metadata } from "next";
import TestimonialsSection from "@/components/Testimonials";
import NotConnectedForm from "@/components/NotConnectedForm";

export const metadata: Metadata = {
  title: "Renewable energy financing for businesses",
  description: "Bloom funds the upfront cost of your renewable energy system. You repay in instalments from what you save on diesel and grid power.",
};

const stats = [
  { v: "₦[X]m", l: "funding per project, up to" },
  { v: "[X] mo", l: "longest repayment term" },
  { v: "[X] days", l: "typical decision time" },
  { v: "₦0", l: "upfront equipment cost [CONFIRM]" },
];

const funded = [
  { t: "Solar", d: "Rooftop and ground systems, with or without batteries." },
  { t: "Wind", d: "Small turbines for windy sites and hybrid systems." },
  { t: "Biogas", d: "Digesters that turn farm and food waste into power and gas." },
  { t: "Small hydro", d: "Run-of-river systems for nearby communities." },
  { t: "Mini-grids", d: "Shared power for markets, estates and villages." },
  { t: "Storage", d: "Batteries that add backup to an existing system." },
];

const steps = [
  { t: "Apply", d: "Tell us about your site, energy use and what you spend on power today." },
  { t: "Assessment", d: "We survey the site, size the right system and check repayment ability." },
  { t: "Funding and install", d: "Your project is funded and a vetted installer puts the system in." },
  { t: "Repay over time", d: "Pay in instalments over the agreed term while you save on energy." },
];

export default function BusinessPage() {
  return (
    <>
      <section style={{ background: "var(--gold)" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center", paddingTop: 80, paddingBottom: 80 }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <div className="eyebrow" style={{ color: "var(--green-900)" }}>For businesses and communities</div>
            <h1 style={{ fontSize: "clamp(40px, 5.5vw, 68px)", lineHeight: 1.03, margin: "16px 0 20px", textWrap: "balance" }}>
              Switch to clean power now. Pay back as you save.
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.6, color: "#2B2410", margin: "0 0 32px", maxWidth: 560 }}>
              Bloom funds the upfront cost of your renewable energy system. You repay in instalments from what you save on
              diesel and grid power.
            </p>
            <div className="btn-row">
              <a href="#apply" className="btn btn-dark">Apply for funding</a>
              <a href="#how" className="btn btn-soft">How it works</a>
            </div>
          </div>
          <div style={{ flex: "1 1 360px", minWidth: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            {stats.map((s) => (
              <div key={s.l} style={{ background: "var(--green-900)", borderRadius: 20, padding: 24 }}>
                <div style={{ font: "700 32px var(--font-display)", color: "var(--gold)" }}>{s.v}</div>
                <div style={{ fontSize: 14, color: "var(--on-dark)" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 96, paddingBottom: 64 }}>
        <h2 className="h2" style={{ marginBottom: 32 }}>What we fund</h2>
        <div className="grid-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 16 }}>
          {funded.map((f) => (
            <div key={f.t} className="card" style={{ borderRadius: 20, padding: 24 }}>
              <h3 style={{ fontSize: 20, margin: "0 0 6px" }}>{f.t}</h3>
              <p style={{ margin: 0, color: "var(--body)", lineHeight: 1.6, fontSize: 15 }}>{f.d}</p>
            </div>
          ))}
        </div>
        <p style={{ margin: "24px 0 0", color: "var(--body)" }}>Who applies: SMEs, clinics, schools, farms, factories, estates and community groups.</p>
      </section>

      <section id="how" className="band-sand">
        <div className="wrap section">
          <h2 className="h2" style={{ marginBottom: 40 }}>How funding works</h2>
          <ol className="grid-auto" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {steps.map((s, i) => (
              <li key={s.t} className="step-card">
                <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TestimonialsSection
        eyebrow="Business stories"
        title="Businesses that switched to clean power with Bloom."
        items={[
          { variant: "cream", quote: "[A real business owner's words about cutting their diesel spend after switching.]", person: "[Name]", role: "[Business] · [City]", tag: "Business" },
          { variant: "gold", quote: "[A real clinic, school or community leader's words about reliable power since installing.]", person: "[Name]", role: "[Organisation] · [City]", tag: "Community" },
        ]}
      />

      <section id="apply" className="wrap section" style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
        <div style={{ flex: "1 1 340px", minWidth: 0 }}>
          <h2 className="h2" style={{ marginBottom: 16 }}>Apply for funding</h2>
          <p className="lead" style={{ marginBottom: 24 }}>It takes about 5 minutes. We&apos;ll contact you within [X] working days.</p>
          <h3 style={{ fontSize: 18, margin: "0 0 8px" }}>Have these ready</h3>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9, color: "var(--body)" }}>
            <li>Business registration (CAC) details</li>
            <li>Recent energy bills or diesel spend</li>
            <li>6 months of bank statements</li>
            <li>Site address and photos</li>
          </ul>
        </div>
        <div className="card" style={{ flex: "2 1 520px", minWidth: 0, borderRadius: 24, padding: "clamp(20px, 5vw, 32px)" }}>
          <NotConnectedForm
            className="form-grid"
            message="Thanks. Online applications aren't connected yet, so nothing was sent. Please call us instead."
          >
            <div><label className="label" htmlFor="b-name">Your name</label><input id="b-name" name="name" className="input" type="text" required autoComplete="name" /></div>
            <div><label className="label" htmlFor="b-biz">Business or organisation</label><input id="b-biz" name="business" className="input" type="text" required autoComplete="organization" /></div>
            <div><label className="label" htmlFor="b-email">Email</label><input id="b-email" name="email" className="input" type="email" required autoComplete="email" /></div>
            <div><label className="label" htmlFor="b-phone">Phone</label><input id="b-phone" name="phone" className="input" type="tel" autoComplete="tel" /></div>
            <div>
              <label className="label" htmlFor="b-state">State</label>
              <select id="b-state" name="state" className="input" defaultValue="">
                <option value="" disabled>Choose a state</option>
                <option>Lagos</option><option>Abuja (FCT)</option><option>Kano</option><option>Rivers</option><option>Oyo</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="b-type">Energy type</label>
              <select id="b-type" name="energy" className="input" defaultValue="Not sure yet">
                <option>Not sure yet</option><option>Solar</option><option>Wind</option><option>Biogas</option><option>Small hydro</option><option>Mini-grid</option><option>Storage</option>
              </select>
            </div>
            <div><label className="label" htmlFor="b-spend">Monthly energy spend (₦)</label><input id="b-spend" name="spend" className="input" type="text" inputMode="numeric" /></div>
            <div><label className="label" htmlFor="b-cost">Estimated project cost (₦), if known</label><input id="b-cost" name="cost" className="input" type="text" inputMode="numeric" /></div>
            <div className="full"><label className="label" htmlFor="b-msg">Tell us about your site</label><textarea id="b-msg" name="message" className="input" rows={4} /></div>
            <div className="full" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span className="muted" style={{ fontSize: 13 }}>By applying you agree to our <a href="#privacy">privacy policy</a>.</span>
              <button type="submit" className="btn btn-dark">Submit application</button>
            </div>
          </NotConnectedForm>
        </div>
      </section>
    </>
  );
}
