import React from "react";
import { motion } from "framer-motion";

function useRouter() {
  const [route, setRoute] = React.useState("landing");
  return { route, push: setRoute };
}

// NEW sharp, dotted star
function DottedStar({
  size = 520,
  outer = 480,
  inner = 230,
  points = 5,
  dot = 2,
  gap = 18,
  strokeW = 10,
  squareDots = true,
  label,
  className = "",
  onClick,
}) {
  const pathD = React.useMemo(() => {
    const cx = 500, cy = 500;
    const step = Math.PI / points;
    let d = "";
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = -Math.PI / 2 + i * step;
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      d += (i === 0 ? "M" : "L") + x + "," + y;
    }
    return d + "Z";
  }, [outer, inner, points]);

  return (
    <div className={`relative select-none ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 1000 1000" className="w-full h-full" role="img" aria-label={label} onClick={onClick}>
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeW}
          strokeLinecap={squareDots ? "butt" : "round"}
          strokeDasharray={`${dot} ${gap}`}
          vectorEffect="non-scaling-stroke"
          shapeRendering={squareDots ? "crispEdges" : "auto"}
        />
      </svg>
      {label && (
        <div className="absolute inset-0 flex items-end justify-center pb-8 pointer-events-none">
          <span className="text-lg md:text-xl">{label}</span>
        </div>
      )}
    </div>
  );
}

function Landing({ push }) {
  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center">
      <div className="max-w-[1200px] w-full px-6 md:px-12 flex items-center justify-between gap-8">
        <motion.div whileHover={{ scale: 1.02 }} className="cursor-pointer" onClick={() => push("work")}>
          <DottedStar size={560} outer={460} inner={210} dot={2} gap={16} strokeW={10} squareDots label="Work" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="cursor-pointer" onClick={() => push("info")}>
          <div className="flex flex-col items-center">
            <DottedStar size={260} outer={200} inner={92} dot={2} gap={14} strokeW={9} squareDots />
            <span className="mt-3">Info</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InfoPage({ push }) {
  return (
    <div className="min-h-screen bg-[#F5CBDD] text-black">
      <header className="flex items-start justify-between px-6 md:px-10 pt-8">
        <div />
        <nav className="text-right space-y-1">
          <a href="mailto:contact@sierradatri.com" className="block underline underline-offset-2">E-mail</a>
          <a href="https://www.instagram.com/s0sierrra/" target="_blank" rel="noopener noreferrer" className="block underline underline-offset-2">Instagram</a>
        </nav>
      </header>

      <main className="px-6 md:px-10 pt-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1200px] mx-auto">
        <section>
          <h2 className="font-semibold mb-4">Skills</h2>
          <ul className="space-y-2 leading-relaxed">
            {["Graphic Design","Logo Design","Typography","Illustration","Art Direction","Branding/Visual Identity","Packaging Design","Presentation Design","Print Design","Social Content Design","Template Design","Merchandise Design"].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <p>Currently at Dreamcrew x Luna Luna<br/>Previously at SSENSE</p>
          <p>Available for select projects<br/>CV ☆ available upon request</p>
        </section>

        <section>
          <p>
            <span className="font-medium">sierra datri ★彡</span> is a multidisciplinary visual designer with
            experience within the fields of fashion, art, music and entertainment.
          </p>
        </section>
      </main>

      <button
        onClick={() => push("landing")}
        className="fixed bottom-6 left-6 rounded-full px-4 py-2 bg-white/70 backdrop-blur hover:bg-white shadow text-sm"
      >
        ← Back
      </button>
    </div>
  );
}

function WorkPlaceholder({ push }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center text-center p-8">
      <div>
        <h1 className="text-3xl md:text-4xl mb-3">Work</h1>
        <p className="max-w-xl">Portfolio grid goes here. I can wire this to your projects (images, case studies, video) and add filters or categories as needed.</p>
        <button onClick={() => push("landing")} className="mt-6 underline">Back</button>
      </div>
    </div>
  );
}

export default function PortfolioApp() {
  const { route, push } = useRouter();

  return (
    <div className="text-[15px] leading-6" style={{ fontFamily: "Favorit, system-ui, 'Helvetica Neue', Arial, sans-serif" }}>
      {route === "landing" && <Landing push={push} />}
      {route === "info" && <InfoPage push={push} />}
      {route === "work" && <WorkPlaceholder push={push} />}
    </div>
  );
}
