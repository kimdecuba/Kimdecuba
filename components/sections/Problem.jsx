export default function Problem({ t, maybes }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="shead">
          <h2 className="rv">{t.probH}</h2>
          <p className="label">01 / {t.k2}</p>
        </div>
        <div className="grid" style={{ "--min": "280px" }}>
          {maybes.map((m, i) => (
            <div className="card lift rv" key={i}>
              <p className="label">{m.num}</p>
              <p style={{ fontSize: "clamp(18px, 1.8vw, 21px)", lineHeight: 1.5, marginTop: 18 }}>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
