import Image from "next/image";
import workshopImg from "@/assets/images/kim-session-workshop-strategy.jpg";

export default function PhotoStrip() {
  return (
    <section style={{ paddingBottom: "clamp(80px, 11vw, 140px)" }}>
      <div className="wrap">
        <div className="rv" style={{ borderRadius: 28, overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
          <Image
            src={workshopImg}
            alt="Kim in an Idea-to-Action session, leading a workshop, and doing strategy work"
            sizes="(max-width: 1240px) 100vw, 1200px"
            style={{ display: "block", width: "100%", height: "auto" }}
          />
        </div>
      </div>
    </section>
  );
}
