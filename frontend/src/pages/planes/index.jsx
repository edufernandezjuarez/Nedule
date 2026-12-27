import SectionGrid from "../../components/shared/SectionGrid";
import { PlanesLogo } from "../../components/shared/PlanesLayout";

// Inicio de la sección Planes. El fondo y la navbar vienen de PlanesLayout.
export default function Planes() {
  return (
    <div className="px-6 pt-8 pb-8">
      {/* Logo — solo mobile */}
      <div className="mb-8 sm:hidden">
        <PlanesLogo />
      </div>

      <SectionGrid
        first="Planes"
        cardClass="bg-planes-card font-semibold"
        enabledClass="text-black hover:bg-[#ffaeae]"
        disabledClass="text-[#7a7a7a]"
      />
    </div>
  );
}
