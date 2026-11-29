import Link from 'next/link'
import type { Project } from '@/data/skillbridge'

export function ProjectCard({
  project,
  showAction = true,
}: {
  project: Project
  showAction?: boolean
}) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-violet-100 bg-white p-6 text-slate-900 shadow-[0_18px_45px_rgba(124,58,237,.08)] transition duration-300 hover:-translate-y-1 hover:border-violet-400 hover:shadow-[0_24px_60px_rgba(124,58,237,.16)]">
      <div className="flex items-center justify-between gap-3">
        <span className="chip bg-violet-100 text-violet-700">{project.domain}</span>
        <span className="text-xs font-semibold text-violet-600">Recrutement ouvert</span>
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950">{project.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.skills.slice(0, 4).map((skill) => (
          <span className="chip bg-violet-50 text-violet-700" key={skill}>
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-end justify-between gap-4 border-t border-slate-100 pt-5">
        <div>
          <p className="text-xs text-slate-400">Proposé par</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{project.owner}</p>
        </div>
        {showAction && (
          <Link
            className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            href="/dashboard/etudiant"
          >
            Voir le projet
          </Link>
        )}
      </div>
    </article>
  )
}
