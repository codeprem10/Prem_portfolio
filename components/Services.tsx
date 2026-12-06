import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="border-b rule">
      <div className="mx-auto max-w-page px-5 py-24 md:px-8">
        <h2 className="heading max-w-[18ch]">Need a website? I build them securely.</h2>
        <p className="mt-5 max-w-[56ch] text-muted">
          I take on freelance redesigns, new builds and hosting. You get a developer who also checks the work like
          an attacker would.
        </p>

        <ul className="mt-12 grid gap-px border rule bg-[rgba(23,20,31,0.14)] md:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="bg-paper p-7">
              <h3 className="text-xl font-bold" style={{ fontVariationSettings: '"wdth" 115' }}>{s.title}</h3>
              <p className="mt-3 text-ink/85">{s.detail}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-muted">
          Recent client work:{" "}
          <a href="#projects" className="link-underline text-ink">the Consistent System website</a>.
        </p>
        <a href="#contact" className="btn btn-primary mt-8">Start a project</a>
      </div>
    </section>
  );
}
