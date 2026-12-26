export default function Faq({ t, faqs }) {
  return (
    <section id="faq" className="section">
      <div className="wrap split">
        <div className="sticky">
          <p className="label">04 / {t.k10}</p>
          <h2 className="h2 rv" style={{ marginTop: 18 }}>
            {t.faqH}
          </h2>
        </div>
        <div>
          {faqs.map((f, i) => (
            <div className="faq-item rv" key={i} data-open={f.isOpen}>
              <button onClick={f.onToggle} aria-expanded={f.isOpen}>
                {f.q}
                <span className="sign">{f.sign}</span>
              </button>
              {f.isOpen && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
