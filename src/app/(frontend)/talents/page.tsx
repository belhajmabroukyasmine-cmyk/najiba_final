import { SiteHeader } from '@/components/SiteHeader'
import { talents } from '@/data/skillbridge'

export default function TalentsPage() {
  return (
    <main className="colorful-page min-h-screen">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-violet-100 bg-white/85 text-slate-950 backdrop-blur-sm">
        <div className="absolute -right-24 -top-32 size-96 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-purple-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="eyebrow text-violet-600">Annuaire de compétences</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-[-.045em] text-slate-950 sm:text-5xl">
            Les bonnes compétences sont plus proches que vous ne le pensez.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-600">
            Découvrez des profils complémentaires, leurs domaines et les compétences qu’ils
            souhaitent mettre au service d’un projet.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {talents.map((talent) => (
          <article
            className="rounded-3xl border border-violet-100 bg-white p-6 text-slate-950 shadow-[0_18px_45px_rgba(124,58,237,.08)] transition hover:-translate-y-1 hover:border-violet-400 hover:shadow-[0_24px_55px_rgba(124,58,237,.14)]"
            key={talent.id}
          >
            <div className="flex items-start justify-between">
              <div className="grid size-13 place-items-center rounded-2xl bg-violet-600 text-sm font-black text-white">
                {talent.initials}
              </div>
              <span className="chip bg-violet-50 text-violet-700">{talent.availability}</span>
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-950">{talent.name}</h2>
            <p className="mt-1 text-sm font-medium text-violet-600">{talent.headline}</p>
            <p className="mt-3 text-sm text-slate-500">{talent.institution}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {talent.skills.map((skill) => (
                <span className="chip bg-violet-50 text-violet-700" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
