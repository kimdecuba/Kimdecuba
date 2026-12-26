"use client";

import { useEffect, useState } from "react";
import { COPY } from "@/content/copy";
import { SERVICES } from "@/content/services";
import { EBOOK } from "@/content/ebook";
import siteConfig from "@/site.config";
import Header from "./sections/Header";
import MobileMenu from "./sections/MobileMenu";
import Hero from "./sections/Hero";
import Band from "./sections/Band";
import Problem from "./sections/Problem";
import PhotoStrip from "./sections/PhotoStrip";
import Offer from "./sections/Offer";
import ActionPlan from "./sections/ActionPlan";
import WhoItsFor from "./sections/WhoItsFor";
import About from "./sections/About";
import HowItWorks from "./sections/HowItWorks";
import Services from "./sections/Services";
import Ebook from "./sections/Ebook";
import Faq from "./sections/Faq";
import FinalCta from "./sections/FinalCta";
import Footer from "./sections/Footer";
import Statement from "./sections/Statement";
import { WhatsApp } from "./icons";

const num = (i) => String(i + 1).padStart(2, "0");
const wrap = (arr) => arr.map((text, i) => ({ text, num: num(i) }));

// Which Services cards are drawn dark (highlighted).
const PKG_DARK = [false, true];
const CARE_DARK = [false, false, true];

// page: "home" (the short homepage) or "about" (About Kim, How it works, Action plan, FAQ).
export default function Site({ page = "home" }) {
  const [lang, setLangState] = useState("en");
  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("kdc-lang", l);
    } catch {}
  };

  useEffect(() => {
    // Keep the chosen language when moving between pages.
    try {
      const saved = localStorage.getItem("kdc-lang");
      if (saved === "en" || saved === "es") setLangState(saved);
    } catch {}
  }, []);
  const [open, setOpen] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    // Close the mobile menu when the window grows past the mobile breakpoint.
    const mq = window.matchMedia("(max-width: 1020px)");
    const onMq = (e) => !e.matches && setMenu(false);
    mq.addEventListener("change", onMq);

    return () => {
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const t = COPY[lang];
  const contactEmail = siteConfig.contactEmail.trim();
  const url = siteConfig.bookingUrl.trim();
  const mailto = "mailto:" + contactEmail;
  const whatsapp = { label: siteConfig.whatsapp, href: "https://wa.me/" + siteConfig.whatsapp.replace(/\D/g, "") };
  const bookHref = url || mailto + "?subject=" + encodeURIComponent(t.mailSubject);
  const bookTarget = url ? "_blank" : "_self";
  const book = { t, bookHref, bookTarget };
  const s = SERVICES[lang];
  const e = EBOOK[lang];
  // Package buttons open a WhatsApp chat with a ready-made message naming the package.
  const waWith = (name) => whatsapp.href + "?text=" + encodeURIComponent(s.waMsg.replace("{name}", name));

  const langProps = { lang, onEn: () => setLang("en"), onEs: () => setLang("es") };
  const onMenu = () => setMenu(!menu);

  return (
    <>
      <Header t={t} s={s} e={e} bookHref={bookHref} bookTarget={bookTarget} onMenu={onMenu} {...langProps} />
      {menu && (
        <MobileMenu t={t} s={s} e={e} bookHref={bookHref} bookTarget={bookTarget} onMenu={onMenu} {...langProps} />
      )}
      {page === "home" && (
        <>
          <Hero {...book} />
          {siteConfig.showBand && (
            <Band marquee={[...t.band, ...t.band, ...t.band, ...t.band].map((text) => ({ text }))} />
          )}
          <Problem t={t} maybes={wrap(t.maybes)} />
          <Statement
            label={t.probTurn}
            text={t.probClose}
            highlight={/^(clarity|direction|claridad|dirección)[,.]?$/i}
          />
          <PhotoStrip />
          <Offer {...book} sessionList={wrap(t.sessionList)} leaveList={wrap(t.leaveList)} />
          <WhoItsFor t={t} forList={wrap(t.forList)} />
          <Services
            t={t}
            s={s}
            whatsapp={whatsapp}
            webHref={waWith(s.webH)}
            dashHref={waWith(s.dash.name)}
            launchHref={waWith(s.launch.name)}
            monthly={s.monthly.map((m, i) => ({ ...m, dark: PKG_DARK[i], href: waWith(m.name) }))}
            care={s.care.map((c, i) => ({ ...c, dark: CARE_DARK[i], href: waWith(c.tier + " " + c.name) }))}
          />
          <Ebook e={e} buyHref={whatsapp.href + "?text=" + encodeURIComponent(e.waMsg)} />
        </>
      )}
      {page === "about" && (
        <>
          <About t={t} pillarWords={t.pillarWords.map((text, i) => ({ text, sep: i < t.pillarWords.length - 1 }))} />
          <HowItWorks t={t} steps={t.steps.map((s, i) => ({ ...s, num: num(i) }))} />
          <ActionPlan
            t={t}
            outlineList={wrap(t.outlineList)}
            planTop={t.planTop}
            planSteps={wrap(t.planSteps).map((s, i) => ({ ...s, num: i + 1 + "." }))}
          />
          <Faq
            t={t}
            faqs={t.faqs.map((f, i) => ({
              ...f,
              isOpen: open === i,
              sign: open === i ? "−" : "+",
              onToggle: () => setOpen(open === i ? -1 : i),
            }))}
          />
        </>
      )}
      <FinalCta {...book} finQs={wrap(t.finQs)} whatsapp={whatsapp} />
      <Footer t={t} s={s} e={e} mailto={mailto} contactEmail={contactEmail} whatsapp={whatsapp} />
      <a className="wa-float" href={whatsapp.href} target="_blank" rel="noopener" aria-label="WhatsApp">
        <WhatsApp size={22} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
