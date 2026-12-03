import { ViewfinderCorners } from "./ViewfinderCorners.tsx";

const annotations = [
  { id: "source", label: "Original source?", className: "inspected-note-source" },
  { id: "when", label: "When was this taken?", className: "inspected-note-when" },
  { id: "context", label: "What’s the context?", className: "inspected-note-context" },
] as const;

/**
 * Abstract social-post illustration for the home hero.
 * Not a real post, platform, brand, person, or news event.
 */
export function InspectedPost() {
  return (
    <figure
      className="inspected-post"
      role="img"
      aria-label="Illustrated mock social post with review notes asking about source, timing, and context. Not a real post."
    >
      <div className="inspected-post-card" aria-hidden="true">
        <div className="inspected-post-header">
          <span className="inspected-avatar" />
          <span className="inspected-meta">
            <span className="inspected-line inspected-line-short" />
            <span className="inspected-line inspected-line-tiny" />
          </span>
        </div>

        <div className="inspected-media">
          <ViewfinderCorners />
          <svg className="inspected-scene" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
            <rect width="320" height="200" fill="#dfe6ee" />
            <rect y="118" width="320" height="82" fill="#9eb0c4" />
            <polygon points="0,118 78,54 148,118" fill="#6e849c" />
            <polygon points="110,118 210,38 300,118" fill="#082041" />
            <circle cx="248" cy="48" r="18" fill="#12539f" />
            <rect x="0" y="150" width="320" height="50" fill="#082041" opacity="0.18" />
          </svg>
        </div>

        <div className="inspected-caption-bars">
          <span className="inspected-line inspected-line-long" />
          <span className="inspected-line inspected-line-medium" />
        </div>
      </div>

      <ul className="inspected-notes" aria-hidden="true">
        {annotations.map((note) => (
          <li key={note.id} className={`inspected-note ${note.className}`}>
            <span className="inspected-note-line" />
            <span className="inspected-note-label">{note.label}</span>
          </li>
        ))}
      </ul>

      <figcaption className="inspected-credit">Illustration — not a real post.</figcaption>
    </figure>
  );
}
