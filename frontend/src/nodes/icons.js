// A lookup of icon name -> the inner SVG shapes for that icon.
// Each entry is just the <path>/<rect>/etc. drawn inside a shared <svg> below.
const ICONS = {
    input: (
      <>
        <path d="M3 12h12" />
        <path d="M11 8l4 4-4 4" />
        <path d="M21 4v16" />
      </>
    ),
    output: (
      <>
        <path d="M9 12h12" />
        <path d="M17 8l4 4-4 4" />
        <path d="M3 4v16" />
      </>
    ),
    llm: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
        <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 
  15h3" />
      </>
    ),
    text: (
      <>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h10" />
      </>
    ),
    math: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" />
      </>
    ),
    filter: <path d="M3 4h18l-7 8v6l-4 2v-8z" />,
    branch: (
      <>
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </>
    ),
    api: (
      <>
        <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
        <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
      </>
    ),
    note: (
      <>
        <path d="M4 4h10l6 6v10H4z" />
        <path d="M14 4v6h6" />
        <path d="M8 14h8M8 17h5" />
      </>
    ),
  };

  // Renders one icon by name. Picks the matching shapes from ICONS above
  // and wraps them in a standard outline-style SVG.
  export const NodeIcon = ({ name, size = 16 }) => (
    <svg
      width={size}                  // icon width in pixels
      height={size}                 // icon height in pixels
      viewBox="0 0 24 24"           // the drawing's internal coordinate box
      fill="none"                   // shapes are outlines, not filled in
      stroke="currentColor"         // line color follows the surrounding text color
      strokeWidth="2"               // line thickness
      strokeLinecap="round"         // rounded line ends
      strokeLinejoin="round"        // rounded line corners
    >
      {/* Look up the requested icon; fall back to "note" if the name is unknown. */}
      {ICONS[name] || ICONS.note}
    </svg>
  );