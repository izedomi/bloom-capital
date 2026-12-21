import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section" style={{ textAlign: "center", minHeight: "50vh" }}>
      <div className="eyebrow">Page not found</div>
      <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "16px 0" }}>We couldn&apos;t find that page.</h1>
      <p className="lead" style={{ marginBottom: 32 }}>It may have moved, or the project may no longer be listed.</p>
      <div className="btn-row" style={{ justifyContent: "center" }}>
        <Link href="/" className="btn btn-dark">Go home</Link>
        <Link href="/projects" className="btn btn-outline">See projects</Link>
      </div>
    </section>
  );
}
