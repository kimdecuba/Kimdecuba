import { Check } from "../icons";

export default function WhoItsFor({ t, forList }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="shead">
          <h2 className="rv">{t.forH}</h2>
          <p className="label">03 / {t.k7}</p>
        </div>
        <div className="grid" style={{ "--min": "270px", gap: 14 }}>
          {forList.map((f, i) => (
            <div
              className="card lift rv"
              key={i}
              style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "20px 22px" }}
            >
              <span className="check" style={{ padding: 0, border: 0 }}>
                <span className="mark" style={{ transform: "translateY(2px)" }}>
                  <Check size={10} />
                </span>
              </span>
              <span style={{ lineHeight: 1.5 }}>{f.text}</span>
            </div>
          ))}
        </div>
        <div
          className="card dark rv"
          style={{
            marginTop: "clamp(24px, 3vw, 36px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(18px, 4vw, 60px)",
          }}
        >
          <p
            style={{
              flex: "1 1 260px",
              font: "500 clamp(24px, 2.6vw, 32px)/1.2 var(--display)",
              letterSpacing: "-0.02em",
              color: "var(--peach)",
            }}
          >
            {t.notH}
          </p>
          <div style={{ flex: "2 1 380px", minWidth: 0 }}>
            <p style={{ fontSize: "clamp(18px, 1.9vw, 21px)", lineHeight: 1.5 }}>{t.notA}</p>
            <p className="muted" style={{ marginTop: 12 }}>
              {t.notB}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
