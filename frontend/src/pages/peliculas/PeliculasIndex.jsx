import SectionGrid from "../../components/shared/SectionGrid";

const C = {
  bg: "#0d0f14",
  white: "#ffffff",
};
const MP = { fontFamily: "'Maven Pro', sans-serif" };

export default function PeliculasIndex() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-6 pt-8 pb-8" style={{ background: C.bg, ...MP }}>
      {/* Logo — solo mobile */}
      <div className="flex items-center gap-2 mb-8 sm:hidden">
        <span style={{ color: "#e05c5c", fontSize: "1.5rem" }}>♥</span>
        <span style={{ color: C.white, fontWeight: 800, fontSize: "1.5rem", ...MP }}>Nedule</span>
      </div>

      <SectionGrid cardClass="bg-[#1c1c1c] font-bold" enabledClass="text-white hover:bg-[#252525]" disabledClass="text-[#7a7a7a]" />
    </div>
  );
}
