import Image from "next/image";
import portraitImg from "@/assets/images/kim-portrait.jpg";
import markImg from "@/assets/images/kim-de-cuba-mark.png";
import { Arrow, Check } from "../icons";

export default function Hero({ t, bookHref, bookTarget }) {
  // "Action." is drawn in the brand gradient; its full stop stays navy.
  const last = t.h1b.replace(/\.$/, "");
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div>
          <p className="label eyebrow rv-load">{t.pillars} — Aruba</p>
          <h1 className="rv-load d1">
            {t.h1a} <span className="grad-text">{last}</span>
            <span className="dot">.</span>
          </h1>
          <p className="sub rv-load d2">{t.heroSub}</p>
          <div className="ctas rv-load d3">
            <a className="btn btn-primary" href={bookHref} target={bookTarget} rel="noopener">
              {t.heroCta}
            </a>
            <a className="btn btn-ghost" href="#offer">
              Idea-to-Action <Arrow />
            </a>
          </div>
          <div className="chips rv-load d3">
            {t.heroFacts.split(" · ").map((f, i) => (
              <span className="chip" key={i}>
                <Check size={12} />
                {f}
              </span>
            ))}
          </div>
        </div>
        <div className="portrait-wrap rv-load d2">
          <div className="orbit" aria-hidden="true">
            <svg viewBox="0 0 132 132">
              <defs>
                <path id="kdc-orbit" d="M66,66 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
              </defs>
              <text>
                <textPath href="#kdc-orbit">Kim de Cuba · {t.tagline.replace(/\.$/, "")} · </textPath>
              </text>
            </svg>
            <Image src={markImg} alt="" />
          </div>
          <div className="portrait">
            <Image
              src={portraitImg}
              alt="Kim de Cuba"
              fill
              sizes="(max-width: 900px) 100vw, 470px"
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
          <p className="hero-tag">{t.pillars}</p>
        </div>
      </div>
    </section>
  );
}
