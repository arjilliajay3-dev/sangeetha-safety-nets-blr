interface ServiceSchematicProps {
  serviceSlug: string;
  title: string;
}

export default function ServiceSchematic({ serviceSlug, title }: ServiceSchematicProps) {
  const isInvisibleGrill = serviceSlug.includes("invisible-grill");
  const isClothHanger = serviceSlug.includes("cloth-hanger");

  return (
    <div className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] p-4 flex flex-col items-center justify-center gap-2">
      <svg
        viewBox="0 0 320 140"
        className="w-full max-w-[300px] h-auto"
        role="img"
        aria-label={`${title} installation schematic diagram`}
      >
        {/* Architectural Ceiling & Floor Slab */}
        <rect x="20" y="12" width="280" height="8" rx="2" fill="#0F3D3E" />
        <rect x="20" y="120" width="280" height="10" rx="2" fill="#0F3D3E" />

        {isClothHanger ? (
          <>
            {/* Ceiling Pulleys */}
            <circle cx="70" cy="24" r="4" fill="#A9442B" />
            <circle cx="250" cy="24" r="4" fill="#A9442B" />
            {/* Vertical Pull Cords */}
            <line x1="70" y1="24" x2="70" y2="52" stroke="#5C6668" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="250" y1="24" x2="250" y2="52" stroke="#5C6668" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="95" y1="20" x2="95" y2="72" stroke="#5C6668" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="225" y1="20" x2="225" y2="72" stroke="#5C6668" strokeWidth="1.5" strokeDasharray="3 2" />
            {/* SS304 Rods */}
            <rect x="50" y="50" width="220" height="5" rx="2.5" fill="#0F3D3E" />
            <rect x="50" y="70" width="220" height="5" rx="2.5" fill="#3D4648" />
            <rect x="50" y="90" width="220" height="5" rx="2.5" fill="#0F3D3E" />
            {/* Wall Cleat */}
            <rect x="292" y="78" width="8" height="24" rx="2" fill="#A9442B" />
          </>
        ) : isInvisibleGrill ? (
          <>
            {/* Top & Bottom Extruded Aluminium Channels */}
            <rect x="24" y="20" width="272" height="6" rx="1" fill="#3D4648" />
            <rect x="24" y="114" width="272" height="6" rx="1" fill="#3D4648" />
            {/* Vertical SS316/SS304 Parallel Cables */}
            {Array.from({ length: 17 }).map((_, idx) => {
              const x = 36 + idx * 15.5;
              return (
                <g key={idx}>
                  <line x1={x} y1="26" x2={x} y2="114" stroke="#0F3D3E" strokeWidth="1.4" />
                  <circle cx={x} cy="23" r="1.8" fill="#A9442B" />
                  <circle cx={x} cy="117" r="1.8" fill="#A9442B" />
                </g>
              );
            })}
          </>
        ) : (
          <>
            {/* Balcony Parapet Railing Bottom Reference */}
            <rect x="24" y="88" width="272" height="32" fill="#E5E3DC" opacity="0.55" />
            <line x1="24" y1="88" x2="296" y2="88" stroke="#3D4648" strokeWidth="2.5" />
            {/* HDPE Perimeter Frame & Tension Hooks */}
            <rect x="28" y="22" width="264" height="96" fill="none" stroke="#0F3D3E" strokeWidth="2" />
            {/* Vertical Mesh Lines */}
            {Array.from({ length: 16 }).map((_, idx) => (
              <line
                key={`v-${idx}`}
                x1={44 + idx * 16}
                y1="22"
                x2={44 + idx * 16}
                y2="118"
                stroke="#5C6668"
                strokeWidth="0.9"
                opacity="0.7"
              />
            ))}
            {/* Horizontal Mesh Lines */}
            {Array.from({ length: 6 }).map((_, idx) => (
              <line
                key={`h-${idx}`}
                x1="28"
                y1={36 + idx * 14}
                x2="292"
                y2={36 + idx * 14}
                stroke="#5C6668"
                strokeWidth="0.9"
                opacity="0.7"
              />
            ))}
            {/* Anchor Hook Dots */}
            {[28, 94, 160, 226, 292].map((x) => (
              <g key={x}>
                <circle cx={x} cy="22" r="2.8" fill="#A9442B" />
                <circle cx={x} cy="118" r="2.8" fill="#A9442B" />
              </g>
            ))}
          </>
        )}
      </svg>
      <span className="text-[11px] font-medium text-[#5C6668] text-center">
        Architectural installation layout diagram &bull; Physical material samples shown during your free visit
      </span>
    </div>
  );
}
