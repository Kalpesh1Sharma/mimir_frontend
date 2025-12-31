import { useState } from "react";

export default function SourceDrawer({ sources }: { sources: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginTop: 8 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ fontSize: 12, opacity: 0.7 }}
      >
        {open ? "Hide Sources" : "Show Sources"}
      </button>

      {open && (
        <ul style={{ marginTop: 6, fontSize: 12 }}>
          {sources.map((s, i) => (
            <li key={i}>
              <a href={s} target="_blank">{s}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
