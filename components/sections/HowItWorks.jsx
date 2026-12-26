export default function HowItWorks({ t, steps }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="shead">
          <h2 className="rv">{t.howH}</h2>
          <p className="label">02 / {t.k9}</p>
        </div>
        <div className="steps">
          {steps.map((st, i) => (
            <div className="step rv" key={i}>
              <span className="label">{st.num}</span>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
