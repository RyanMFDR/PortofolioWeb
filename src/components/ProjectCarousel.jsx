import { useRef, useState, useEffect, useCallback } from "react";
import { Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

const gradients = [
  "from-indigo-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-rose-500",
  "from-sky-500 to-blue-600",
  "from-fuchsia-500 to-pink-600",
  "from-amber-500 to-orange-600",
];

const initials = (name) =>
  name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

export default function ProjectCarousel({ projects }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const card = el.children[0];
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
    setActive(Math.round(el.scrollLeft / step));
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = (i) => {
    const el = trackRef.current;
    const card = el.children[0];
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollTo({ left: i * step, behavior: "smooth" });
  };

  const slide = (dir) => {
    const el = trackRef.current;
    const card = el.children[0];
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        onClick={() => slide(-1)}
        disabled={!canPrev}
        aria-label="Previous project"
        className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-white shadow-lg text-gray-700 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-default transition"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => slide(1)}
        disabled={!canNext}
        aria-label="Next project"
        className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-white shadow-lg text-gray-700 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-default transition"
      >
        <ChevronRight size={20} />
      </button>

      <div
        ref={trackRef}
        onScroll={update}
        className="no-scrollbar flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth py-4 px-1"
      >
        {projects.map((project, i) => (
          <article
            key={project.name}
            className="snap-start flex-none w-[85%] sm:w-[60%] md:w-[calc((100%-4rem)/3)] bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            {project.imageUrl ? (
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.imageUrl})` }}
              />
            ) : (
              <div
                className={`h-48 bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}
              >
                <span className="text-5xl font-bold text-white/90 tracking-wide">
                  {initials(project.name)}
                </span>
              </div>
            )}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2 text-gray-800">{project.name}</h3>
              <p className="text-gray-600 mb-4 flex-1">{project.description}</p>
              <div className="flex justify-between items-end gap-2">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-1 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} on GitHub`}
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Github size={16} className="text-gray-600" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name}`}
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                    >
                      <ExternalLink size={16} className="text-gray-600" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {projects.map((p, i) => (
          <button
            key={p.name}
            onClick={() => goTo(i)}
            aria-label={`Go to ${p.name}`}
            className={`h-2 rounded-full transition-all ${
              i === active ? "w-6 bg-gray-800" : "w-2 bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}