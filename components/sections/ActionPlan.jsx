import Image from "next/image";
import markImg from "@/assets/images/kim-de-cuba-mark.png";

export default function ActionPlan({ t, outlineList, planTop, planSteps }) {
  return (
    <section className="section">
      <div className="wrap split" style={{ alignItems: "center" }}>
        <div>
          <p className="label">03 / {t.k6}</p>
          <h2 className="h2 rv" style={{ marginTop: 18 }}>
            {t.apH}
          </h2>
          <p className="intro" style={{ marginTop: 22 }}>
            {t.apIntro}
          </p>
          <p className="label" style={{ margin: "32px 0 6px" }}>
            {t.apOutlines}
          </p>
          <div className="numlist">
            {outlineList.map((o, i) => (
              <div className="row" key={i}>
                <span className="n">{o.num}</span>
                <span>{o.text}</span>
              </div>
            ))}
          </div>
          <p
            style={{
              font: "400 clamp(21px, 2.3vw, 27px)/1.3 var(--display)",
              letterSpacing: "-0.01em",
              marginTop: 32,
              maxWidth: "30ch",
            }}
          >
            {t.apNot} <span className="grad-text">{t.apIs}</span>
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <p className="chip label" style={{ fontSize: 11 }}>
            {t.apLabel}
          </p>
          <div
            className="card rv"
            style={{
              width: "min(100%, 480px)",
              borderRadius: 22,
              padding: "clamp(24px, 3.2vw, 38px)",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
              <div>
                <p style={{ font: "400 clamp(22px, 2.3vw, 27px)/1.1 var(--display)", letterSpacing: "-0.01em" }}>
                  {t.docTitle}
                </p>
                <p className="price-note" style={{ marginTop: 8 }}>
                  {t.docFor}
                </p>
              </div>
              <Image
                src={markImg}
                alt=""
                style={{ height: 40, width: "auto", mixBlendMode: "multiply", flexShrink: 0 }}
              />
            </div>
            <div style={{ height: 2, background: "var(--grad)", margin: "20px 0 4px", borderRadius: 2 }} />
            {planTop.map((r, i) => (
              <div key={i} style={{ padding: "13px 0", borderBottom: "1px solid var(--line)" }}>
                <p className="label" style={{ fontSize: 10.5, marginBottom: 4 }}>
                  {r.label}
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.5 }}>{r.text}</p>
              </div>
            ))}
            <div style={{ padding: "13px 0" }}>
              <p className="label" style={{ fontSize: 10.5, marginBottom: 6 }}>
                {t.docSteps}
              </p>
              {planSteps.map((ps, i) => (
                <div key={i} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.5, padding: "2px 0" }}>
                  <span style={{ font: "500 13px/1.7 var(--mono)", color: "var(--terra-dk)" }}>{ps.num}</span>
                  <span>{ps.text}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 8,
                background: "var(--navy)",
                color: "var(--cream)",
                borderRadius: 14,
                padding: "16px 18px",
              }}
            >
              <p className="label light" style={{ fontSize: 10.5, marginBottom: 4 }}>
                {t.docFirstLabel}
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.5 }}>{t.docFirst}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
