import Link from "next/link";

export default function MobileMenu({ t, s, e, bookHref, bookTarget, lang, onMenu, onEn, onEs }) {
  return (
    <div className="mmenu">
      <div className="top">
        <span className="label">{t.tagline}</span>
        <button className="close" onClick={onMenu} aria-label="Close">
          &#215;
        </button>
      </div>
      <nav>
        <Link href="/" onClick={onMenu}>
          {t.navHome}
        </Link>
        <Link href="/about" onClick={onMenu}>
          {t.navAbout}
        </Link>
        <Link href="/#offer" onClick={onMenu}>
          Idea-to-Action
        </Link>
        <Link href="/#services" onClick={onMenu}>
          {s.navServices}
        </Link>
        <Link href="/#ebook" onClick={onMenu}>
          {e.navEbook}
        </Link>
        <Link href="/about#faq" onClick={onMenu}>
          {t.navFaq}
        </Link>
      </nav>
      <span className="lang">
        <button onClick={onEn} aria-pressed={lang === "en"}>
          EN
        </button>
        <button onClick={onEs} aria-pressed={lang === "es"}>
          ES
        </button>
      </span>
      <a className="btn btn-primary btn-block" href={bookHref} target={bookTarget} rel="noopener" onClick={onMenu}>
        {t.navBook}
      </a>
    </div>
  );
}
