interface CodeProps {
  title?: string;
  language?: string;
  children: string;
  /** Renders on a dark surface, used for terminal transcripts. */
  dark?: boolean;
}

export default function Code({ title, language, children, dark = false }: CodeProps) {
  return (
    <figure
      className={
        dark
          ? "overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm"
          : "overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
      }
    >
      {(title || language) && (
        <figcaption
          className={
            dark
              ? "flex items-center justify-between border-b border-zinc-800 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500"
              : "flex items-center justify-between border-b border-zinc-200 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500"
          }
        >
          <span>{title}</span>
          <span>{language}</span>
        </figcaption>
      )}
      <pre
        className={
          dark
            ? "overflow-x-auto px-4 py-4 text-[13px] leading-relaxed text-zinc-300"
            : "overflow-x-auto px-4 py-4 text-[13px] leading-relaxed text-zinc-800"
        }
      >
        <code className="font-mono">{children}</code>
      </pre>
    </figure>
  );
}
