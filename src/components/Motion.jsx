/* Split-text and count-up helpers used by headings and statistics.
   Screen readers get the plain text once; the animated letters are aria-hidden. */

export function Split({ text, by = 'word', className = '', wordClass = '', delay = 0, step }) {
  if (typeof text !== 'string') return text;
  const words = text.trim().split(/\s+/);
  let n = 0;
  const st = step ?? (by === 'char' ? 22 : 70);
  return (
    <span className={`ts ts--${by} ${className}`} style={{ '--sd': `${delay}ms`, '--st': `${st}ms` }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <span key={wi}>
            <span className="ts__w">
              {by === 'char'
                ? Array.from(w).map((c, ci) => (
                    <span key={ci} className="ts__c" style={{ '--i': n++ }}>{c}</span>
                  ))
                : <span className={`ts__c ${wordClass}`} style={{ '--i': n++ }}>{w}</span>}
            </span>
            {wi < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Renders the final value (so no-JS and screen readers are correct); the motion engine counts up on view. */
export function CountUp({ value, suffix = '' }) {
  return <span className="count" data-count={value} data-suffix={suffix}>{`${value}${suffix}`}</span>;
}
