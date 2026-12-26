import { CheckRow } from "../icons";

export default function Offer({ t, sessionList, leaveList, bookHref, bookTarget }) {
  return (
    <section id="offer" className="section">
      <div className="wrap split">
        <div>
          <p className="label">02 / {t.k5}</p>
          <h2 className="h2 rv" style={{ marginTop: 18 }}>
            {t.offH}
          </h2>
          <p className="intro" style={{ marginTop: 22 }}>
            {t.offSub}
          </p>
          <p className="label" style={{ margin: "clamp(32px, 4vw, 44px) 0 6px" }}>
            {t.offDuring}
          </p>
          <div className="numlist">
            {sessionList.map((s, i) => (
              <div className="row" key={i}>
                <span className="n">{s.num}</span>
                <span>{s.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card sticky rv" style={{ padding: "clamp(28px, 3.4vw, 40px)" }}>
          <p className="label">{t.offLeave}</p>
          <div style={{ marginTop: 8 }}>
            {leaveList.map((l, i) => (
              <CheckRow key={i}>{l.text}</CheckRow>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 16,
              marginTop: 26,
              paddingTop: 22,
              borderTop: "1px solid var(--line)",
            }}
          >
            <span className="label" style={{ color: "var(--muted)" }}>
              {t.offInvest}
            </span>
            <span className="price">$125</span>
          </div>
          <a
            className="btn btn-primary btn-block"
            href={bookHref}
            target={bookTarget}
            rel="noopener"
            style={{ marginTop: 24 }}
          >
            {t.offCta}
          </a>
          <p className="muted" style={{ fontSize: 14.5, marginTop: 18, textAlign: "center" }}>
            {t.offBoundary}
          </p>
        </div>
      </div>
    </section>
  );
}
