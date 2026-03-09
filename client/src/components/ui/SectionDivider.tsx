interface SectionDividerProps {
  /** Hex color of the section above */
  from: string;
  /** Hex color of the section below */
  to: string;
  /** Mirror the diagonal direction */
  flip?: boolean;
}

/**
 * Renders a diagonal SVG divider between two sections.
 * Place it immediately after the "from" section in the JSX.
 */
export function SectionDivider({ from, to, flip = false }: SectionDividerProps) {
  return (
    <div style={{ backgroundColor: from, lineHeight: 0, display: 'block' }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 56"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', width: '100%' }}
        preserveAspectRatio="none"
      >
        <polygon
          points={flip ? '0,0 1440,56 0,56' : '1440,0 1440,56 0,56'}
          fill={to}
        />
      </svg>
    </div>
  );
}
