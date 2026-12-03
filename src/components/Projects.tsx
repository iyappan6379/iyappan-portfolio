import Reveal, { SectionHeading } from "./Reveal";
import { projects } from "../data/profile";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  // Live sample sites first so they form the 5 + 5 grid; the three older
  // projects without a live link wrap into a further row below them.
  const liveProjects = projects.filter((p) => "link" in p && p.link);
  const olderProjects = projects.filter((p) => !("link" in p && p.link));
  const orderedProjects = [...liveProjects, ...olderProjects];

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading kicker="04 — Projects" title="SELECTED WORK." />
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {orderedProjects.map((p, i) => {
            const content = (
              <>
                <p className="font-mono text-[10px] tracking-[0.25em] text-[#a1a1aa]">PROJECT {p.index}</p>
                <h3 className="font-display text-base sm:text-lg font-bold mt-1.5 leading-snug group-hover:grad-text transition">{p.title}</h3>
                <p className="mt-1.5 text-xs text-[#a1a1aa] leading-relaxed line-clamp-2">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{p.tech.map((t) => (<span key={t} className="rounded-full border border-white/12 px-2 py-0.5 text-[10px] text-white/85">{t}</span>))}</div>
                <p className="mt-3 inline-flex items-center gap-1 text-xs text-[#a1a1aa]">{("link" in p && p.link) ? "View live demo" : "Case study available on request"} <ArrowUpRight size={14} /></p>
              </>
            );
            return (
              <Reveal key={p.title} delay={(i % 5) * 0.05} className="h-full">
                {("link" in p && p.link) ? (
                  <a href={p.link} target="_blank" rel="noreferrer" className="group flex h-full flex-col rounded-2xl overflow-hidden border border-white/8 bg-[#111] hover:border-white/20 hover:-translate-y-0.5 transition">
                    {"image" in p && p.image ? (<img src={p.image} alt={`${p.title} preview`} loading="lazy" className="w-full aspect-video object-cover object-top" />) : null}
                    <div className="p-4 flex flex-1 flex-col">{content}</div>
                  </a>
                ) : (
                  <article className="group flex h-full flex-col rounded-2xl overflow-hidden border border-white/8 bg-[#111] hover:border-white/20 transition">
                    <div className={`aspect-video bg-gradient-to-br ${p.hue} relative flex items-center justify-center overflow-hidden`}>
                      <span className="font-display font-extrabold text-5xl leading-none text-white/25 group-hover:scale-110 transition duration-700" aria-hidden>{p.index}</span>
                      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_10%,rgba(255,255,255,.14),transparent)]" aria-hidden />
                    </div>
                    <div className="p-4 flex flex-1 flex-col">{content}</div>
                  </article>
                )}
              </Reveal>
            );
          })}
        </div>
        <Reveal><p className="mt-8 text-sm text-[#a1a1aa]">More work — including ZYNA, Namma Loco and P2G League — will be showcased here once verified details and screenshots are added.</p></Reveal>
      </div>
    </section>
  );
}
