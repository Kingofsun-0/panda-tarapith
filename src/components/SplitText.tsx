// Splits text into letters and animates each one in sequence.
// The full phrase is exposed to screen readers via aria-label.
export default function SplitText({
  text,
  className = "",
  startDelay = 0,
  step = 35,
}: {
  text: string;
  className?: string;
  startDelay?: number;
  step?: number;
}) {
  let index = 0;
  const words = text.split(" ");

  return (
    <span aria-label={text} className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {[...word].map((char) => {
            const delay = startDelay + index * step;
            index++;
            return (
              <span key={`${wi}-${delay}`} className="char-in" style={{ animationDelay: `${delay}ms` }}>
                {char}
              </span>
            );
          })}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
