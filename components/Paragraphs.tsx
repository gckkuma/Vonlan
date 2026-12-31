/** Plain text from the admin panel: an empty line starts a paragraph, single line breaks are kept. */
export default function Paragraphs({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {text
        .split(/\r?\n\s*\r?\n/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i} className="whitespace-pre-line break-words text-left">
            {p.trim()}
          </p>
        ))}
    </div>
  );
}
