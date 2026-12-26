import { useEffect, useRef } from "react";

// A large centred statement whose words light up one by one as it scrolls through the screen.
// Words matching `highlight` light up in the brand colour.
export default function Statement({ label, text, highlight }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = [...el.querySelectorAll(".w")];
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const lit = Math.round(p * spans.length * 1.15);
      spans.forEach((s, i) => s.classList.toggle("on", i < lit));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [text]);

  return (
    <section className="section statement">
      <div className="wrap">
        <p className="label">{label}</p>
        <p className="big" ref={ref}>
          {words.map((w, i) => (
            <span key={i}>
              <span className={highlight.test(w) ? "w hl" : "w"}>{w}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
