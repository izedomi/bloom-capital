"use client";

import { useState } from "react";
import { faqGroups } from "@/lib/data";

export default function FaqBrowser() {
  const [active, setActive] = useState(0);
  const group = faqGroups[active];
  return (
    <section className="wrap faq-layout" style={{ paddingBottom: 96 }}>
      <div role="group" aria-label="Question topics" className="faq-topics">
        {faqGroups.map((g, i) => (
          <button key={g.title} type="button" className="pill" aria-pressed={i === active} onClick={() => setActive(i)}>
            {g.title}
          </button>
        ))}
      </div>
      <div className="faq-body">
        <h2 style={{ fontSize: 28, margin: "0 0 8px" }}>{group.title}</h2>
        <div className="faq-list" key={group.title}>
          {group.items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
