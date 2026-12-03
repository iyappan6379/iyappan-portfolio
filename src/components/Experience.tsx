import Reveal, { SectionHeading } from "./Reveal";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#0b0b0b]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading kicker="03 — Experience" title="MY PROFESSIONAL JOURNEY." />
        <Reveal delay={0.1}>
          <p className="mt-5 text-[#a1a1aa]">Vitalize Ventures — Dubai, United Arab Emirates | Remote</p>
        </Reveal>
        <div className="relative mt-14 pl-8 sm:pl-12">
          <div
            className="absolute left-2 sm:left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#8f1748] via-white/20 to-[#477bff]"
            aria-hidden
          />
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.08}>
              <article className="relative pb-14 last:pb-0">
                <span
                  className="absolute -left-8 sm:-left-12 top-2 ml-[3px] sm:ml-[7px] w-3.5 h-3.5 rounded-full bg-[#080808] border-2 border-[#477bff]"
                  aria-hidden
                />
                <p className="font-mono text-xs tracking-[0.25em] text-[#477bff]">{job.period.toUpperCase()}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-2">{job.role}</h3>
                <ul className="mt-4 space-y-2 text-[#a1a1aa]">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-[#8f1748]">—</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
