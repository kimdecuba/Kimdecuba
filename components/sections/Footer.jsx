import Link from "next/link";
import Image from "next/image";
import markImg from "@/assets/images/kim-de-cuba-mark.png";
import { Facebook, Globe, Instagram, Mail, WhatsApp } from "../icons";

export default function Footer({ t, s, e, mailto, contactEmail, whatsapp }) {
  const tiles = [
    { icon: <WhatsApp />, label: "WhatsApp", value: whatsapp.label, href: whatsapp.href },
    { icon: <Mail />, label: "Email", value: contactEmail, href: mailto },
    { icon: <Instagram />, label: "Instagram", value: "@kimdecuba", href: "https://www.instagram.com/kimdecuba" },
    { icon: <Facebook />, label: "Facebook", value: "Kimberly de Cuba" },
    { icon: <Globe />, label: t.fWebsite, value: "www.kimdecuba.com", href: "https://www.kimdecuba.com" },
  ];
  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "clamp(56px, 8vw, 96px) 0 32px" }}>
      <div className="wrap">
        <div className="split" style={{ alignItems: "start" }}>
          <div>
            <div className="brand">
              <Image src={markImg} alt="" style={{ height: 56 }} />
              <span>
                <b style={{ fontSize: 22 }}>Kim de Cuba</b>
                <small>{t.tagline}</small>
              </span>
            </div>
            <p className="label" style={{ marginTop: 22, color: "var(--muted)" }}>
              {t.pillars}
            </p>
          </div>
          <div className="tiles">
            {tiles.map((x, i) => {
              const inner = (
                <>
                  <span className="ic">{x.icon}</span>
                  <span style={{ minWidth: 0 }}>
                    <small>{x.label}</small>
                    <span>{x.value}</span>
                  </span>
                </>
              );
              return x.href ? (
                <a
                  className="tile"
                  key={i}
                  href={x.href}
                  target={x.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener"
                >
                  {inner}
                </a>
              ) : (
                <div className="tile" key={i}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
        <div
          style={{
            marginTop: "clamp(40px, 6vw, 64px)",
            paddingTop: 22,
            borderTop: "1px solid var(--line)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <p className="price-note">© 2026 Kim de Cuba · Aruba</p>
          <nav className="nav" style={{ flexWrap: "wrap", gap: 18 }}>
            <Link href="/about">{t.navAbout}</Link>
            <Link href="/#offer">Idea-to-Action</Link>
            <Link href="/#services">{s.navServices}</Link>
            <Link href="/#ebook">{e.navEbook}</Link>
            <Link href="/about#faq">{t.navFaq}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
