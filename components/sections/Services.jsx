// Services: website creation, Website Care plans and social media packages.
// All text lives in content/services.js. Cards marked `dark` are the highlighted ones.
import { CheckRow, WhatsApp } from "../icons";

function PriceRow({ price, note }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: "6px 12px", margin: "18px 0 6px" }}>
      <span className="price">{price}</span>
      <span className="price-note">{note}</span>
    </div>
  );
}

function LabeledItem({ b, text }) {
  return (
    <p className="check" style={{ display: "block" }}>
      <strong style={{ fontWeight: 600 }}>{b}:</strong> <span className="muted">{text}</span>
    </p>
  );
}

// A small decorative dashboard drawing in the brand colours.
function DashPreview() {
  const bars = [38, 52, 44, 66, 58, 80, 72];
  return (
    <div
      aria-hidden="true"
      style={{
        marginTop: 28,
        borderRadius: 16,
        background: "var(--navy)",
        padding: 18,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10,
        boxShadow: "var(--shadow)",
      }}
    >
      {[
        ["72%", "rgba(232,161,132,0.9)"],
        ["+18", "rgba(247,242,231,0.9)"],
      ].map(([v, c], i) => (
        <div key={i} style={{ background: "rgba(247,242,231,0.07)", borderRadius: 10, padding: "10px 12px" }}>
          <div style={{ height: 5, width: "50%", borderRadius: 3, background: "rgba(247,242,231,0.2)" }} />
          <div style={{ font: "400 24px/1.2 var(--display)", color: c, marginTop: 8 }}>{v}</div>
        </div>
      ))}
      <div
        style={{
          gridColumn: "1 / -1",
          background: "rgba(247,242,231,0.07)",
          borderRadius: 10,
          padding: "12px 12px 10px",
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          height: 96,
        }}
      >
        {bars.map((h, i) => (
          <span
            key={i}
            style={{
              flex: 1,
              height: h + "%",
              borderRadius: "4px 4px 2px 2px",
              background: i === bars.length - 2 ? "var(--grad)" : "rgba(247,242,231,0.22)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

const cardTitle = { font: "400 clamp(26px, 2.8vw, 34px)/1.08 var(--display)", letterSpacing: "-0.01em", marginTop: 12 };

export default function Services({ s, whatsapp, webHref, dashHref, launchHref, monthly, care }) {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="shead">
          <h2 className="rv">
            {s.svcHa} <span className="grad-text">{s.svcHb}</span>
          </h2>
          <p className="label">04 / {s.svcK}</p>
        </div>
        <p className="intro">{s.svcIntro}</p>

        {/* Website Starter Package */}
        <article
          className="card dark rv"
          style={{
            marginTop: "clamp(36px, 5vw, 56px)",
            display: "grid",
            gap: "clamp(28px, 4vw, 56px)",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            padding: "clamp(28px, 4vw, 52px)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <p className="label light">{s.webTier}</p>
            <h3 style={{ ...cardTitle, fontSize: "clamp(30px, 3.4vw, 44px)" }}>{s.webH}</h3>
            <p className="muted" style={{ marginTop: 14 }}>
              {s.webP}
            </p>
            <PriceRow price={s.webPrice} note={s.webPriceNote} />
            <a
              className="btn btn-primary"
              href={webHref}
              target="_blank"
              rel="noopener"
              style={{ marginTop: 22, alignSelf: "flex-start" }}
            >
              <WhatsApp size={18} /> {s.webCta}
            </a>
          </div>
          <div>
            <p className="label light">{s.webIncH}</p>
            <div style={{ marginTop: 6 }}>
              {s.webList.map((text, i) => (
                <CheckRow key={i}>{text}</CheckRow>
              ))}
            </div>
          </div>
          <div>
            <p className="label light" style={{ color: "#b9c7d4" }}>
              {s.webNotH}
            </p>
            <div style={{ marginTop: 6 }}>
              {s.webNot.map((text, i) => (
                <CheckRow key={i} no>
                  {text}
                </CheckRow>
              ))}
            </div>
          </div>
        </article>

        {/* Add-ons and domain options */}
        <div className="grid" style={{ "--min": "300px", marginTop: "clamp(16px, 2vw, 24px)" }}>
          <div className="card rv">
            <p className="label">{s.addTag}</p>
            <h4 style={{ ...cardTitle, fontSize: 26, marginBottom: 8 }}>{s.addH}</h4>
            {s.addons.map((a, i) => (
              <div
                className="check"
                key={i}
                style={{ justifyContent: "space-between", alignItems: "baseline", gap: 16 }}
              >
                <span>{a.name}</span>
                <span style={{ font: "500 13px/1.4 var(--mono)", color: "var(--terra-dk)", textAlign: "right" }}>
                  {a.price}
                </span>
              </div>
            ))}
          </div>
          {s.domainOpts.map((d, i) => (
            <div className="card rv" key={i}>
              <p className="label">{d.tag}</p>
              <h4 style={{ ...cardTitle, fontSize: 26, marginBottom: 8 }}>{d.name}</h4>
              {d.items.map((text, j) => (
                <CheckRow key={j}>{text}</CheckRow>
              ))}
            </div>
          ))}
        </div>

        {/* Website Care plans */}
        <div className="subhead">
          <h3>{s.careH}</h3>
          <p>{s.careP}</p>
        </div>
        <div className="grid" style={{ "--min": "290px", alignItems: "stretch" }}>
          {care.map((c, i) => (
            <article
              className={`card lift rv${c.dark ? " dark" : ""}`}
              key={i}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <p className={c.dark ? "label light" : "label"}>{c.tier}</p>
              <h4 style={cardTitle}>{c.name}</h4>
              <PriceRow price={c.price} note={s.perMonth} />
              <p className="muted" style={{ fontSize: 15.5, margin: "6px 0 10px" }}>
                {c.who}
              </p>
              {c.items.map((text, j) => (
                <CheckRow key={j}>{text}</CheckRow>
              ))}
              <a
                className={`btn btn-block ${c.dark ? "btn-primary" : "btn-dark"}`}
                href={c.href}
                target="_blank"
                rel="noopener"
                style={{ marginTop: "auto", transform: "none" }}
              >
                <WhatsApp size={18} /> {s.pkgCta}
              </a>
            </article>
          ))}
        </div>
        <div
          className="card rv"
          style={{
            marginTop: "clamp(16px, 2vw, 24px)",
            display: "grid",
            gap: "clamp(20px, 4vw, 48px)",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            background: "rgba(255,255,255,0.6)",
          }}
        >
          <div>
            <p style={{ font: "400 20px/1.35 var(--display)", letterSpacing: "-0.01em" }}>{s.careNote}</p>
            <p className="muted" style={{ marginTop: 12 }}>
              {s.careRoll}
            </p>
          </div>
          <div>
            <p className="label">{s.careOutH}</p>
            <div
              style={{
                marginTop: 6,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                columnGap: 24,
              }}
            >
              {s.careOut.map((text, i) => (
                <CheckRow key={i} no>
                  {text}
                </CheckRow>
              ))}
            </div>
          </div>
        </div>

        {/* Business dashboards */}
        <div className="subhead">
          <h3>{s.dash.h}</h3>
          <p>{s.dash.p}</p>
        </div>
        <article
          className="card rv"
          style={{
            padding: "clamp(28px, 4vw, 48px)",
            display: "grid",
            gap: "clamp(28px, 4vw, 56px)",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <p className="label">{s.dash.tier}</p>
            <h4 style={cardTitle}>{s.dash.name}</h4>
            <p className="muted" style={{ marginTop: 10 }}>
              {s.dash.who}
            </p>
            <div style={{ margin: "22px 0 6px" }}>
              <span className="price" style={{ fontSize: "clamp(32px, 3.4vw, 42px)" }}>
                {s.dash.price}
              </span>
              <span className="price-note" style={{ display: "block", marginTop: 8 }}>
                {s.dash.priceNote}
              </span>
            </div>
            <a
              className="btn btn-primary"
              href={dashHref}
              target="_blank"
              rel="noopener"
              style={{ marginTop: 18, alignSelf: "flex-start" }}
            >
              <WhatsApp size={18} /> {s.pkgCta}
            </a>
            <DashPreview />
          </div>
          <div>
            <p className="label">{s.dash.showH}</p>
            <div style={{ marginTop: 6 }}>
              {s.dash.show.map((text, i) => (
                <CheckRow key={i}>{text}</CheckRow>
              ))}
            </div>
          </div>
          <div>
            <p className="label">{s.dash.incH}</p>
            <div style={{ marginTop: 6 }}>
              {s.dash.inc.map((text, i) => (
                <CheckRow key={i}>{text}</CheckRow>
              ))}
            </div>
            <p className="muted" style={{ fontSize: 14.5, marginTop: 14 }}>
              {s.dash.note}
            </p>
          </div>
        </article>

        {/* Social media packages */}
        <div className="subhead">
          <h3>{s.smH}</h3>
          <p>{s.smP}</p>
        </div>
        <article className="card rv" style={{ padding: "clamp(28px, 4vw, 48px)" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "20px 40px",
              paddingBottom: 24,
              borderBottom: "1px solid var(--line)",
            }}
          >
            <div style={{ flex: "1 1 340px" }}>
              <p className="label">{s.launch.tier}</p>
              <h4 style={cardTitle}>{s.launch.name}</h4>
              <p className="muted" style={{ marginTop: 10, maxWidth: "52ch" }}>
                {s.launch.who}
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px" }}>
              <div>
                <span className="price">{s.launch.price}</span>
                <span className="price-note" style={{ display: "block", marginTop: 6 }}>
                  {s.launch.priceNote}
                </span>
              </div>
              <a className="btn btn-primary" href={launchHref} target="_blank" rel="noopener">
                <WhatsApp size={18} /> {s.pkgCta}
              </a>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gap: "8px clamp(24px, 4vw, 48px)",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              marginTop: 22,
            }}
          >
            {s.launch.groups.map((g, i) => (
              <div key={i}>
                <p className="label" style={{ marginBottom: 4 }}>
                  {g.h}
                </p>
                {g.items.map((it, j) => (
                  <LabeledItem key={j} {...it} />
                ))}
              </div>
            ))}
          </div>
        </article>
        <div className="grid" style={{ "--min": "360px", marginTop: "clamp(16px, 2vw, 24px)", alignItems: "stretch" }}>
          {monthly.map((m, i) => (
            <article
              className={`card lift rv${m.dark ? " dark" : ""}`}
              key={i}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <p className={m.dark ? "label light" : "label"}>{m.tier}</p>
              <h4 style={cardTitle}>{m.name}</h4>
              <p className="muted" style={{ margin: "10px 0 8px" }}>
                {m.who}
              </p>
              {m.items.map((it, j) => (
                <LabeledItem key={j} {...it} />
              ))}
              <div style={{ marginTop: "auto" }}>
                <PriceRow price={m.price} note={m.priceNote} />
                <a
                  className={`btn btn-block ${m.dark ? "btn-primary" : "btn-dark"}`}
                  href={m.href}
                  target="_blank"
                  rel="noopener"
                  style={{ marginTop: 14 }}
                >
                  <WhatsApp size={18} /> {s.pkgCta}
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="intro" style={{ marginTop: "clamp(36px, 5vw, 56px)" }}>
          {s.svcNote}
        </p>
        <p style={{ marginTop: 14, fontWeight: 500 }}>
          {s.svcContact}{" "}
          <a href={whatsapp.href} target="_blank" rel="noopener" style={{ color: "var(--terra)" }}>
            {whatsapp.label}
          </a>
        </p>
      </div>
    </section>
  );
}
