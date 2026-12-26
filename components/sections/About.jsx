import Image from "next/image";
import aboutImg from "@/assets/images/kim-about.jpg";

export default function About({ t, pillarWords }) {
  return (
    <section id="about" className="hero">
      <div className="wrap" style={{ gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 1.2fr)", alignItems: "center" }}>
        <div className="portrait-wrap rv-load" style={{ width: "min(100%, 440px)" }}>
          <div className="portrait" style={{ aspectRatio: "3 / 4" }}>
            <Image
              src={aboutImg}
              alt="Kim de Cuba"
              fill
              sizes="(max-width: 900px) 100vw, 440px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>
        <div>
          <p className="label eyebrow rv-load">01 / {t.k8}</p>
          <h1 className="rv-load d1" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>
            {t.abH}
          </h1>
          <p
            className="rv-load d2"
            style={{ fontSize: "clamp(19px, 2vw, 23px)", lineHeight: 1.55, marginTop: 26, maxWidth: "50ch" }}
          >
            {t.abP1}
          </p>
          <p className="intro rv-load d2" style={{ marginTop: 18 }}>
            {t.abP2}
          </p>
          <p
            className="grad-text rv-load d3"
            style={{
              font: "400 clamp(24px, 2.8vw, 34px)/1.2 var(--display)",
              letterSpacing: "-0.01em",
              marginTop: 26,
              display: "inline-block",
            }}
          >
            {t.abP3}
          </p>
          <p className="intro rv-load d3" style={{ marginTop: 14 }}>
            {t.abP4}
          </p>
          <div className="chips rv-load d3" style={{ marginTop: 28 }}>
            {pillarWords.map((w, i) => (
              <span className="chip" key={i} style={{ font: "400 16px/1 var(--display)", padding: "12px 20px" }}>
                <span className="label" style={{ fontSize: 11 }}>
                  0{i + 1}
                </span>
                {w.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
