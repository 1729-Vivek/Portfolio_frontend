import { projects } from "../data";
import { CardSkeleton } from "../components/Skeleton";

function ProjectCard({ p }) {
  return (
    <article className="rounded-2xl border bg-white dark:bg-slate-800 p-5 shadow-sm hover:shadow transition">
      <h3 className="font-semibold text-lg">{p.title}</h3>
      {p.description && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{p.description}</p>}
      {Array.isArray(p.tags) && p.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t, i) => (
            <span key={i} className="text-xs rounded-full px-2 py-1 bg-gray-100 dark:bg-slate-700">
              {t}
            </span>
          ))}
        </div>
      )}
      {p.link && (
        <a className="inline-block mt-3 text-sm underline" href={p.link} target="_blank" rel="noreferrer">
          View
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

        {projects.map((p, i) => (
          <ProjectCard key={i} p={p} />
        ))}
      </div>
    </div>
  );
}
