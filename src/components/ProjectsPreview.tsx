import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPreview() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-end justify-between">
          <div className="space-y-3">
            <p className="text-violet-400 text-sm font-medium tracking-widest uppercase">
              Work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Projects
            </h2>
            <p className="text-gray-400 text-lg max-w-xl">
              Shipping apps at the intersection of mobile and AI.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm"
          >
            View all →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href="/projects"
              className="group block bg-white/[0.03] border border-white/10 rounded-2xl p-7 hover:border-violet-500/30 hover:bg-white/[0.05] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{project.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-violet-400 text-xs">{project.tagline}</p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full shrink-0 ${
                      project.statusColor === "green"
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                        project.statusColor === "green"
                          ? "bg-green-400"
                          : "bg-yellow-400"
                      }`}
                    />
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-600">
                      +{project.tech.length - 5} more
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-sm text-violet-400 group-hover:text-violet-300 transition-colors">
                  <span>View details</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 md:hidden text-center">
          <Link
            href="/projects"
            className="text-violet-400 hover:text-violet-300 transition-colors text-sm"
          >
            View all projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
