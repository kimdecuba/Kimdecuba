import { WhatsApp } from "../icons";

export default function FinalCta({ t, finQs, bookHref, bookTarget, whatsapp }) {
  return (
    <section id="book" style={{ padding: "clamp(40px, 6vw, 80px) 0" }}>
      <div className="wrap">
        <div className="cta-panel rv">
          <div className="grid-lines" aria-hidden="true" />
          <p className="label light">{t.finFacts}</p>
          <h2>{t.finH}</h2>
          <div className="chips" style={{ marginTop: 28 }}>
            {finQs.map((q, i) => (
              <span
                className="chip"
                key={i}
                style={{
                  background: "rgba(247,242,231,0.08)",
                  borderColor: "rgba(247,242,231,0.18)",
                  color: "var(--cream)",
                }}
              >
                {q.text}
              </span>
            ))}
          </div>
          <p style={{ fontSize: "clamp(17px, 1.8vw, 20px)", marginTop: 26, color: "#d5dde5" }}>{t.finTogether}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
            <a className="btn btn-primary" href={bookHref} target={bookTarget} rel="noopener">
              {t.finCta}
            </a>
            <a className="btn btn-outline-light" href={whatsapp.href} target="_blank" rel="noopener">
              <WhatsApp size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
