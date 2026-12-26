export default function Band({ marquee }) {
  return (
    <div className="band" aria-hidden="true">
      <div className="track">
        {marquee.map((m, i) => (
          <span key={i}>
            {m.text}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
