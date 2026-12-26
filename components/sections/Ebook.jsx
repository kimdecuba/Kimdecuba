// Ebook: "From Idea to Action" guide & workbook, bought through WhatsApp.
// Text lives in content/ebook.js.
import { CheckRow, WhatsApp } from "../icons";

export default function Ebook({ e, buyHref }) {
  return (
    <section id="ebook" className="section">
      <div className="wrap split" style={{ alignItems: "center" }}>
        {/* Book cover, drawn in the brand colours */}
        <div style={{ perspective: 1400, display: "flex", justifyContent: "center" }}>
          <div
            className="rv"
            role="img"
            aria-label={`${e.title} — ${e.coverBy}`}
            style={{
              position: "relative",
              width: "min(100%, 380px)",
              aspectRatio: "3 / 4.2",
              borderRadius: "10px 22px 22px 10px",
              background: "var(--navy)",
              color: "var(--cream)",
              overflow: "hidden",
              padding: "clamp(26px, 3.4vw, 38px)",
              display: "flex",
              flexDirection: "column",
              boxShadow: "var(--shadow-lg), inset 10px 0 0 rgba(0,0,0,0.18)",
              transform: "rotateY(-12deg) rotateX(3deg)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                width: 420,
                height: 420,
                right: -200,
                top: -170,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(201,111,78,0.6), transparent 68%)",
              }}
            />
            <span className="label light" style={{ position: "relative" }}>
              {e.coverKicker}
            </span>
            <span
              style={{
                position: "relative",
                marginTop: "auto",
                font: "700 clamp(40px, 5vw, 56px)/0.95 var(--display)",
                letterSpacing: "-0.05em",
              }}
            >
              From Idea
              <br />
              to <span className="grad-text">Action</span>.
            </span>
            <span
              style={{ position: "relative", height: 2, width: 56, background: "var(--grad)", margin: "22px 0 16px" }}
            />
            <span className="label" style={{ position: "relative", color: "#b9c7d4" }}>
              Clarity · Strategy · Action
            </span>
            <span style={{ position: "relative", font: "500 15px/1 var(--display)", marginTop: 10 }}>{e.coverBy}</span>
          </div>
        </div>
        <div>
          <p className="label">05 / {e.k}</p>
          <p className="chip" style={{ marginTop: 18 }}>
            {e.tag}
          </p>
          <h2 className="h2 rv" style={{ marginTop: 18 }}>
            {e.title}
          </h2>
          <p className="intro" style={{ marginTop: 18 }}>
            {e.sub}
          </p>
          <p className="label" style={{ margin: "28px 0 4px" }}>
            {e.insideH}
          </p>
          {e.inside.map((text, i) => (
            <CheckRow key={i}>{text}</CheckRow>
          ))}
          <p className="muted" style={{ fontSize: 14.5, marginTop: 14 }}>
            {e.includes}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 26px", marginTop: 28 }}>
            <div>
              <span className="price">{e.price}</span>
              <span className="price-note" style={{ display: "block", marginTop: 6 }}>
                {e.priceNote}
              </span>
            </div>
            <a className="btn btn-primary" href={buyHref} target="_blank" rel="noopener">
              <WhatsApp size={18} /> {e.cta}
            </a>
          </div>
          <p className="muted" style={{ fontSize: 14.5, marginTop: 16 }}>
            {e.how}
          </p>
        </div>
      </div>
    </section>
  );
}
