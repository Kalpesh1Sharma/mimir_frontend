export default function ThemeToggle({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <button onClick={() => onChange(value === "factual" ? "creative" : "factual")}>
      {value === "factual" ? "Mimir Mode" : "Minimal Mode"}
    </button>
  );
}
