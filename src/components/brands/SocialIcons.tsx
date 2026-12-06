// Small round social buttons, styled by each brand page (colours, outline, shadow).
export type Social = "youtube" | "facebook" | "instagram" | "tiktok" | "pinterest";

const NAMES: Record<Social, string> = {
  youtube: "YouTube",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  pinterest: "Pinterest",
};

// Simple single-colour glyphs on a 24×24 grid, filled with currentColor.
function Glyph({ name }: { name: Social }) {
  switch (name) {
    case "youtube":
      return <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1Z" />;
    case "facebook":
      return <path d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.5 1.6-1.5h1.6V4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.3H7.6v3.2h2.7v8Z" />;
    case "instagram":
      return (
        <>
          <path d="M12 3.5c-2.3 0-2.6 0-3.5.1-2.6.1-4.3 1.8-4.4 4.4-.1.9-.1 1.2-.1 3.5v1c0 2.3 0 2.6.1 3.5.1 2.6 1.8 4.3 4.4 4.4.9.1 1.2.1 3.5.1s2.6 0 3.5-.1c2.6-.1 4.3-1.8 4.4-4.4.1-.9.1-1.2.1-3.5v-1c0-2.3 0-2.6-.1-3.5-.1-2.6-1.8-4.3-4.4-4.4-.9-.1-1.2-.1-3.5-.1Zm0 1.7c2.2 0 2.5 0 3.4.1 1.7.1 2.6 1 2.7 2.7.1.9.1 1.2.1 3.4v1.2c0 2.2 0 2.5-.1 3.4-.1 1.7-1 2.6-2.7 2.7-.9.1-1.2.1-3.4.1s-2.5 0-3.4-.1c-1.7-.1-2.6-1-2.7-2.7-.1-.9-.1-1.2-.1-3.4v-1.2c0-2.2 0-2.5.1-3.4.1-1.7 1-2.6 2.7-2.7.9-.1 1.2-.1 3.4-.1Z" />
          <path d="M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4Zm0 6.8a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z" />
          <circle cx="16.4" cy="7.6" r="1" />
        </>
      );
    case "tiktok":
      return <path d="M16.6 3.5h-3v11.6a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.5h-.8a5.7 5.7 0 1 0 5.7 5.7V9.3a7 7 0 0 0 4 1.3V7.5a4.1 4.1 0 0 1-4.1-4Z" />;
    case "pinterest":
      return <path d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c0-.8 0-1.9.2-2.8l1.2-5.2s-.3-.6-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.4.7 1.4 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.6 2 1.7 2 2 0 3.4-2.6 3.4-5.7 0-2.3-1.6-4.1-4.4-4.1a5 5 0 0 0-5.2 5c0 .9.3 1.6.7 2.1.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.5-.6-2.2-2.2-2.2-4 0-3 2.5-6.5 7.4-6.5 4 0 6.6 2.9 6.6 6 0 4.1-2.3 7.2-5.6 7.2-1.1 0-2.2-.6-2.5-1.3l-.7 2.7c-.3.9-.7 1.8-1.2 2.5A9.5 9.5 0 1 0 12 2.5Z" />;
  }
}

export function SocialIcons({
  links,
  className = "",
  itemClassName = "",
  itemStyle,
  size = 48,
}: {
  links: Partial<Record<Social, string>>;
  className?: string;
  itemClassName?: string;
  itemStyle?: React.CSSProperties;
  size?: number;
}) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`} aria-label="Social media">
      {(Object.keys(links) as Social[]).map((k) => (
        <li key={k}>
          {links[k] ? (
            <a
              href={links[k]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={NAMES[k]}
              title={NAMES[k]}
              className={`inline-flex items-center justify-center rounded-full transition-transform hover:-translate-y-0.5 ${itemClassName}`}
              style={{ width: size, height: size, ...itemStyle }}
            >
              <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="currentColor" aria-hidden>
                <Glyph name={k} />
              </svg>
            </a>
          ) : (
            // account not opened yet: shown, but quiet and not clickable
            <span
              title={`${NAMES[k]} — soon`}
              aria-label={`${NAMES[k]} (coming soon)`}
              className={`inline-flex items-center justify-center rounded-full opacity-40 ${itemClassName}`}
              style={{ width: size, height: size, ...itemStyle }}
            >
              <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="currentColor" aria-hidden>
                <Glyph name={k} />
              </svg>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
