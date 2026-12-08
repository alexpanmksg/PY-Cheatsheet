/** Renders text where `backticks` mark inline code. */
export default function RichText({ text }) {
  const parts = text.split('`');
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="ic">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
