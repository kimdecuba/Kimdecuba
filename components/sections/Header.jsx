import Link from "next/link";
import Image from "next/image";
import markImg from "@/assets/images/kim-de-cuba-mark.png";

export default function Header({ t, s, e, bookHref, bookTarget, lang, onEn, onEs, onMenu }) {
  return (
    <header className="header">
      <div className="bar">
        <Link href="/" className="brand">
          <Image src={markImg} alt="" />
          <span>
            <b>Kim de Cuba</b>
            <small>{t.tagline}</small>
          </span>
        </Link>
        <nav className="nav kdc-wide">
          <Link href="/">{t.navHome}</Link>
          <Link href="/about">{t.navAbout}</Link>
          <Link href="/#offer">Idea-to-Action</Link>
          <Link href="/#services">{s.navServices}</Link>
          <Link href="/#ebook">{e.navEbook}</Link>
          <Link href="/about#faq">{t.navFaq}</Link>
          <span className="lang">
            <button onClick={onEn} aria-pressed={lang === "en"}>
              EN
            </button>
            <button onClick={onEs} aria-pressed={lang === "es"}>
              ES
            </button>
          </span>
          <a className="btn btn-primary btn-sm" href={bookHref} target={bookTarget} rel="noopener">
            {t.navBook}
          </a>
        </nav>
        <button className="menu-btn kdc-narrow" onClick={onMenu} aria-label="Menu">
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
