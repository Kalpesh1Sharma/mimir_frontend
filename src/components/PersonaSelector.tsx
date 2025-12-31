type Props = {
  persona: string;
  setPersona: (p: string) => void;
  mode: string;
  setMode: (m: string) => void;
};

export default function PersonaSelector({
  persona,
  setPersona,
  mode,
  setMode,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mt-4">
      <select
        value={persona}
        onChange={(e) => setPersona(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="corporate">Corporate</option>
        <option value="emotional_support">Emotional Support</option>
        <option value="python_only">Python Only</option>
        <option value="historical_style">Historical Style</option>
      </select>

      <select
        value={mode}
        onChange={(e) => setMode(e.target.value)}
      >
        <option value="factual">Factual</option>
        <option value="creative">Creative</option>
      </select>
    </div>
  );
}
