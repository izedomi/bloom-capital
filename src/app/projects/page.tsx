import type { Metadata } from "next";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import TestimonialsSection from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Projects",
  description: "Compare vetted renewable energy projects across Nigeria by energy type, location, size, term and expected return.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 64, paddingBottom: 32 }}>
        <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.04, margin: "0 0 16px" }}>Renewable energy projects</h1>
        <p className="lead" style={{ fontSize: 18, maxWidth: 640 }}>
          Every project is vetted before it lists. Compare the energy type, location, size, term and expected return,
          then invest from small amounts.
        </p>
      </section>
      <ProjectsBrowser />
      <TestimonialsSection
        eyebrow="From our projects"
        title="The people behind and around every project."
        items={[
          { variant: "cream", quote: "[A real investor's words about backing several projects across Nigeria.]", person: "[Name]", role: "Investor · [City]", tag: "Investor" },
          { variant: "gold", quote: "[A real community member's words about what a Bloom-funded project changed where they live or work.]", person: "[Name]", role: "[Project] · [Town]", tag: "Community" },
        ]}
      />
    </>
  );
}
