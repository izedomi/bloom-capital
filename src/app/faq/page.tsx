import type { Metadata } from "next";
import FaqBrowser from "@/components/FaqBrowser";
import TestimonialsSection from "@/components/Testimonials";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers for investors and for businesses seeking renewable energy funding.",
};

export default function FaqPage() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 40 }}>
        <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.04, margin: "0 0 16px" }}>Frequently asked questions</h1>
        <p className="lead" style={{ fontSize: 18 }}>Answers for investors and for businesses seeking funding.</p>
      </section>
      <FaqBrowser />
      <TestimonialsSection
        eyebrow="In their words"
        title="Others had the same questions. Here's how it went."
        items={[
          { variant: "cream", quote: "[A real investor's words about how getting started and getting their first payout worked in practice.]", person: "[Name]", role: "Investor · [City]", tag: "Investor" },
          { variant: "gold", quote: "[A real business owner's words about how clear the application and repayment process was.]", person: "[Name]", role: "[Business] · [City]", tag: "Business" },
        ]}
      />
      <section id="contact" className="wrap section">
        <div className="cta-panel">
          <div>
            <h2>Still have a question?</h2>
            <p>Call {contact.phone} or email {contact.email}.</p>
          </div>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="btn btn-gold">Contact us</a>
        </div>
      </section>
    </>
  );
}
