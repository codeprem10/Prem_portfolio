import Image from "next/image";
import { skills, timeline, workingOn } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="border-b rule">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-24 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="self-start lg:sticky lg:top-24">
          <figure className="relative">
            <div className="cyanotype aspect-[9/10] overflow-hidden border rule">
              <Image src="/prem.jpg" alt="Portrait of Prem Gore" fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover object-top" />
            </div>
            <figcaption className="note mt-3 text-lg">subject: builder turned breaker, Pune</figcaption>
          </figure>
        </div>

        <div>
          <h2 className="heading">From building applications to securing them</h2>
          <div className="prose-measure mt-7 text-[1.1rem] text-ink/90">
            <p>
              I started as a full-stack developer and got curious about how the apps I built could be attacked. Now
              that's my full-time work: I test web, mobile and API targets and research AI security. Knowing how apps
              are built helps me find where they break.
            </p>
          </div>

          <ol className="mt-12 border-t rule">
            {timeline.map((t, i) => (
              <li key={t.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b rule py-5 sm:grid-cols-[2.5rem_9rem_1fr]">
                <span className="note text-xl leading-7" aria-hidden>{i + 1}</span>
                <span className="text-sm leading-7 text-muted max-sm:col-start-2">{t.when}</span>
                <div className="max-sm:col-start-2">
                  <p className="font-semibold leading-7">{t.title}</p>
                  <p className="text-[0.95rem] text-ink/80">{t.place}</p>
                  <p className="mt-1 text-[0.95rem] text-muted">{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold" style={{ fontVariationSettings: '"wdth" 112' }}>What I work on now</h3>
              <ul className="mt-3 space-y-2 text-[0.97rem] text-ink/85">
                {workingOn.map((w) => (
                  <li key={w} className="flex gap-2.5">
                    <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold" style={{ fontVariationSettings: '"wdth" 112' }}>Security toolkit</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{skills.security.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-semibold" style={{ fontVariationSettings: '"wdth" 112' }}>Engineering</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills.engineering.map((s) => <li key={s} className="border rule px-2.5 py-0.5 text-[0.82rem] text-ink/80">{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
