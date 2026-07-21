/**
 * Atmospheric page background — pure CSS layered radial gradients.
 * Teal light upper-left, blue-green glow lower-right.
 * Lights drift almost imperceptibly (26–40 s, translate a few %, scale 1.00–1.05).
 * No texture · no grain · no pattern. Max opacity: ~10–12%.
 */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-abyss">
      {/* Teal — upper left */}
      <div
        className="ambient-blob -left-[20%] -top-[25%] h-[80vmax] w-[80vmax] animate-[ambient-a_28s_ease-in-out_infinite_alternate]"
        style={{
          background:
            "radial-gradient(circle, rgba(57,213,199,0.09) 0%, rgba(57,213,199,0.025) 35%, transparent 62%)",
        }}
      />
      {/* Blue-green — lower right */}
      <div
        className="ambient-blob -right-[22%] -bottom-[28%] h-[85vmax] w-[85vmax] animate-[ambient-b_36s_ease-in-out_infinite_alternate]"
        style={{
          background:
            "radial-gradient(circle, rgba(30,180,150,0.07) 0%, rgba(30,180,150,0.02) 38%, transparent 62%)",
        }}
      />
      {/* Indigo — upper right accent */}
      <div
        className="ambient-blob -right-[18%] -top-[18%] h-[55vmax] w-[55vmax] animate-[ambient-a_32s_ease-in-out_infinite_alternate-reverse]"
        style={{
          background:
            "radial-gradient(circle, rgba(80,100,220,0.06) 0%, transparent 55%)",
        }}
      />
      {/* Warm teal — bottom center, very faint */}
      <div
        className="ambient-blob left-[18%] -bottom-[35%] h-[70vmax] w-[70vmax] animate-[ambient-c_42s_ease-in-out_infinite_alternate]"
        style={{
          background: "radial-gradient(circle, rgba(15,174,154,0.05) 0%, transparent 55%)",
        }}
      />
    </div>
  )
}
