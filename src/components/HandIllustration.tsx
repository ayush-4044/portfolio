/**
 * Pen-and-ink fist gripping a bundle of strings, seen from the palm side:
 * four curled fingers stacked index-to-pinky, nails tucked against the palm,
 * the thumb wrapped across the index finger. Local coordinates are centred on
 * the fist; strings run behind the fingers, entering at the top (≈ y -40) and
 * trailing out below the little finger. The forearm leaves to the lower left
 * in a shirt cuff that matches the portrait.
 */
export function HandIllustration() {
  return (
    <g className="hand" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <radialGradient id="hand-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy="18" rx="92" ry="74" fill="url(#hand-shadow)" transform="translate(14 18)" />

      {/* loose string tails trailing out below the little finger */}
      <path className="h-string" d="M14 60 C12 84 20 102 12 132" />
      <path className="h-string" d="M20 61 C22 86 34 100 32 128" />
      <path className="h-string" d="M25 61 C30 80 48 92 54 116" />
      <path className="h-string" d="M30 60 C40 74 62 80 76 98" />

      {/* palm, thenar and heel of the hand, running into the wrist */}
      <path
        className="h-fill h-ink h-bold"
        d="M-96 22 C-90 0 -80 -14 -60 -22 C-40 -28 -20 -26 -10 -20 L-6 64 C-12 76 -30 80 -44 72 L-60 70 Z"
      />
      <path className="h-ink h-thin" d="M-26 44 C-30 54 -36 62 -44 66" />
      <path className="h-hatch" d="M-50 54 l-8 -8 M-44 60 l-9 -9 M-36 64 l-9 -9 M-82 0 l9 -6 M-84 10 l9 -6" />

      {/* sleeve and cuff, drawn along the forearm */}
      <g transform="translate(-60 34) rotate(53)">
        <path className="h-fill h-ink" d="M-44 16 C-20 8 20 8 46 16 L96 620 L-160 620 Z" />
        <path className="h-ink" d="M-42 32 C-18 24 20 24 46 32" />
        <path className="h-ink h-thin" d="M-41 38 C-18 30 20 30 46 38" />
        <circle className="h-fill h-ink" cx="14" cy="54" r="4.2" />
        <path className="h-ink h-thin" d="M-26 70 C-20 90 -18 108 -22 134 M28 66 C32 86 38 100 36 126" />
        <path className="h-hatch" d="M-40 120 l10 -12 M-34 126 l10 -12 M-28 132 l10 -12 M36 140 l8 -10" />
      </g>

      {/* fingers, little finger first so each sits over the one below */}
      <path
        className="h-fill h-ink h-bold"
        d="M-10 46 C6 42 28 42 40 46 C50 50 50 62 40 66 C24 69 2 69 -8 65 C-15 61 -15 50 -10 46 Z"
      />
      <path className="h-ink h-thin" d="M-9 49 C-2 48 1 52 1 56 C1 60 -2 63 -9 62" />
      <path className="h-ink h-thin" d="M12 48 C10 53 10 59 12 64 M34 50 C37 53 37 59 34 62" />

      <path
        className="h-fill h-ink h-bold"
        d="M-14 22 C4 17 34 17 48 21 C58 25 58 42 48 47 C30 50 4 50 -12 47 C-19 42 -19 27 -14 22 Z"
      />
      <path className="h-ink h-thin" d="M-13 26 C-5 25 -1 29 -1 34 C-1 39 -5 43 -12 43" />
      <path className="h-ink h-thin" d="M10 23 C8 30 8 38 10 45 M42 26 C45 30 45 38 42 42 M38 28 C40 32 40 36 38 40" />

      <path
        className="h-fill h-ink h-bold"
        d="M-16 -7 C4 -12 38 -11 52 -6 C62 -2 62 16 52 21 C32 25 4 25 -14 22 C-21 16 -21 -1 -16 -7 Z"
      />
      <path className="h-ink h-thin" d="M-15 -2 C-6 -3 -2 2 -2 7 C-2 12 -6 17 -14 17" />
      <path className="h-ink h-thin" d="M46 -1 C49 4 49 12 46 16 M42 1 C44 5 44 11 42 14" />

      <path
        className="h-fill h-ink h-bold"
        d="M-12 -34 C6 -39 34 -38 47 -33 C57 -29 58 -13 50 -8 C32 -5 6 -5 -10 -8 C-17 -14 -17 -28 -12 -34 Z"
      />
      <path className="h-ink h-thin" d="M44 -28 C47 -24 47 -17 44 -13" />

      {/* shading on the lower edge of each finger */}
      <path className="h-hatch" d="M30 -8 l-4 -5 M38 -9 l-4 -5 M30 21 l-4 -5 M38 20 l-4 -5 M28 46 l-4 -5 M36 45 l-4 -5 M26 66 l-3 -4" />

      {/* thumb wrapped across the index finger */}
      <path
        className="h-fill"
        d="M-96 22 C-90 -10 -66 -40 -30 -42 C-4 -42 24 -32 36 -20 C43 -13 40 -3 31 -3 C16 -4 0 -11 -20 -12 C-38 -12 -52 -4 -60 10 L-80 30 Z"
      />
      <path
        className="h-ink h-bold"
        d="M-96 22 C-90 -10 -66 -40 -30 -42 C-4 -42 24 -32 36 -20 C43 -13 40 -3 31 -3 C16 -4 0 -11 -20 -12 C-38 -12 -52 -4 -60 10"
      />
      <path className="h-ink h-thin" d="M20 -27 C28 -26 35 -20 36 -12 C29 -11 22 -17 20 -27 Z" />
      <path className="h-highlight" d="M24 -24 C28 -23 31 -20 32 -16" />
      <path className="h-ink h-thin" d="M-6 -40 C-4 -31 -4 -20 -7 -12" />
      <path className="h-hatch" d="M-8 -13 l6 -6 M2 -10 l6 -6 M12 -7 l6 -6 M-56 -6 l8 -8 M-48 -10 l8 -8" />
    </g>
  )
}
