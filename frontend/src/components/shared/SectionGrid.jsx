import { useNavigate } from "react-router-dom";

// Botones de inicio, compartidos por el home de cada sección.
// Los que tienen enabled: false todavía no tienen página y se ven en gris.
const SECTIONS = [
  { label: "IMDB", path: "/peliculas/listas", enabled: true },
  { label: "Planes", path: "/planes", enabled: true },
  { label: "Juegos", path: "/juegos", enabled: false },
  { label: "Musica", path: "/musica", enabled: false },
  { label: "Drive", path: "/drive", enabled: false },
  { label: "Juegos de mesa", path: "/juegos-de-mesa", enabled: false },
  { label: "Libros", path: "/libros", enabled: false },
  { label: "Recetario", path: "/recetario", enabled: false },
];

// first: label de la sección que va primera (por defecto, el orden de SECTIONS)
export default function SectionGrid({ cardClass, enabledClass, disabledClass, first }) {
  const navigate = useNavigate();
  const sections = first
    ? [...SECTIONS.filter((s) => s.label === first), ...SECTIONS.filter((s) => s.label !== first)]
    : SECTIONS;

  return (
    <div className="flex flex-wrap gap-4">
      {sections.map((s) => (
        <button
          key={s.label}
          onClick={() => navigate(s.path)}
          disabled={!s.enabled}
          className={`w-[180px] h-[110px] rounded-2xl flex items-center justify-center text-center text-[1.1rem] leading-normal transition duration-150 enabled:active:scale-[0.97] disabled:cursor-default ${cardClass} ${
            s.enabled ? enabledClass : disabledClass
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
