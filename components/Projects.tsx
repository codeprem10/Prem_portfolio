import BankMarkup from "./BankMarkup";
import { consistentSite, infosecBank, projects, type Kind } from "@/lib/content";

const kindColor: Record<Kind, string> = {
  Security: "bg-orange",
  "Client work": "bg-ink",
  "Web app": "bg-violet",
};

function KindTag({ kind, when }: { kind: Kind; when?: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${kindColor[kind]}`} aria-hidden />
      <span>{when ? `${kind}, ${when}` : kind}</span>
    </p>
  );
}

const titleStyle = { fontVariationSettings: '"wdth" 120' };

export default function Projects() {
  return (
    <section id="projects" className="border-b rule">
      <div className="mx-auto max-w-page px-5 py-24 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="heading">Projects</h2>
          <p className="note text-xl">built, then tested</p>
        </div>

        {/* InfoSec Bank */}
        <article className="mt-12 grid items-center gap-10 border rule bg-paper p-6 md:p-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="order-2 lg:order-1">
            <BankMarkup />
          </div>
          <div className="order-1 lg:order-2">
            <KindTag kind={infosecBank.kind} when={infosecBank.when} />
            <h3 className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-none" style={titleStyle}>
              {infosecBank.name}
            </h3>
            <p className="mt-5 text-[1.12rem] font-medium leading-relaxed">{infosecBank.summary}</p>
            <p className="mt-4 text-muted">{infosecBank.detail}</p>
            <p className="mt-6 text-sm font-semibold">What the test found</p>
            <ul className="mt-2 space-y-1.5">
              {infosecBank.findings.map((f) => (
                <li key={f} className="flex gap-2.5 text-[0.97rem]">
                  <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
              {infosecBank.stack.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
            <p className="mt-5 text-sm text-muted">{infosecBank.note}</p>
          </div>
        </article>

        {/* Consistent System */}
        <article className="mt-8 grid items-center gap-10 border rule bg-lilac p-6 md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <a href={consistentSite.href} target="_blank" rel="noreferrer" className="group block border border-ink bg-paper p-5 shadow-[6px_6px_0_#17141F] transition-shadow hover:shadow-[6px_6px_0_#6B3FF5]" aria-label="Open consistentsystem.com">
            <div className="flex gap-1.5 pb-4" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-orange" />
              <span className="h-2.5 w-2.5 rounded-full bg-violet" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
            </div>
            <p className="font-mono text-sm text-muted">consistentsystem.com</p>
            <p className="mt-6 text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold leading-[1.05] group-hover:text-violet" style={titleStyle}>
              Cybersecurity staffing, services and careers
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden>
              {["Staffing", "Services", "Careers"].map((t) => (
                <span key={t} className="border rule px-2 py-3 text-center text-xs text-muted">{t}</span>
              ))}
            </div>
          </a>
          <div>
            <KindTag kind={consistentSite.kind} when={consistentSite.when} />
            <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-none" style={titleStyle}>
              {consistentSite.name}
            </h3>
            <p className="mt-4 text-[1.08rem] font-medium">{consistentSite.summary}</p>
            <ul className="mt-4 space-y-2">
              {consistentSite.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[0.97rem] text-ink/85">
                  <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-violet" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <a href={consistentSite.href} target="_blank" rel="noreferrer" className="btn btn-ghost mt-7">Visit the site</a>
          </div>
        </article>

        {/* The rest */}
        <ul className="mt-16 border-t rule">
          {projects.map((p) => (
            <li key={p.name} className="grid gap-3 border-b rule py-7 md:grid-cols-[13rem_1fr_auto] md:items-baseline md:gap-8">
              <KindTag kind={p.kind} when={p.when} />
              <div>
                <h3 className="text-[1.45rem] font-bold leading-tight" style={{ fontVariationSettings: '"wdth" 115' }}>{p.name}</h3>
                <p className="mt-2 max-w-[60ch] text-ink/85">{p.summary}</p>
                <p className="mt-3 text-sm text-muted">{p.stack.join(", ")}</p>
              </div>
              <div className="flex gap-5 md:justify-end">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-underline whitespace-nowrap text-[0.95rem]">
                    {l.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
