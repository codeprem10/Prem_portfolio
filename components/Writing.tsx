import { profile } from "@/lib/content";

// Static on purpose: the site never lists post titles, so it never needs updating.
// The cards are stylised "redacted" drafts that point to the blog.
const cards = [
  { rot: "-rotate-[7deg]", pos: "left-[4%] top-[14%]", tone: "bg-lilac", lines: [92, 70, 84, 52] },
  { rot: "rotate-[5deg]", pos: "left-[30%] top-[4%]", tone: "bg-paper", lines: [80, 95, 60, 76] },
  { rot: "-rotate-[2deg]", pos: "left-[16%] top-[30%]", tone: "bg-paper", lines: [88, 64, 90, 58], top: true },
];

export default function Writing() {
  return (
    <section id="writing" className="bg-night text-white">
      <div className="mx-auto grid max-w-page items-center gap-14 px-5 py-24 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h2 className="display text-[clamp(3rem,8vw,6rem)]">Cyber Track</h2>
          <p className="mt-6 max-w-[40ch] text-[1.12rem] text-white/80">
            My cybersecurity blog. Real attacks and new vulnerabilities, explained in plain language.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={profile.blog} target="_blank" rel="noreferrer" className="btn btn-primary !shadow-[4px_4px_0_#6B3FF5]">
              Read the latest post
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border-[1.5px] border-white/70 text-white hover:border-orange hover:text-orange">
              Follow on LinkedIn
            </a>
          </div>
        </div>

        <div>
        <a
          href={profile.blog}
          target="_blank"
          rel="noreferrer"
          aria-label="Open the Cyber Track blog"
          className="group relative mx-auto block aspect-[1/1] w-full max-w-[520px] sm:aspect-[5/4]"
        >
          {cards.map((c, i) => (
            <div
              key={i}
              className={`absolute w-[64%] ${c.pos} ${c.rot} ${c.tone} border border-ink p-5 text-ink shadow-[8px_8px_0_rgba(107,63,245,0.55)] transition-transform duration-500 ease-out motion-reduce:transition-none ${
                c.top ? "z-10 group-hover:-translate-y-3 group-hover:rotate-0" : i === 0 ? "group-hover:-translate-x-4" : "group-hover:translate-x-4"
              }`}
              aria-hidden
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold" style={{ fontVariationSettings: '"wdth" 120' }}>Cyber Track</span>
                {c.top && <span className="note text-base">latest</span>}
              </div>
              <div className="mt-4 h-[3px] w-12 bg-violet" />
              <div className="mt-4 space-y-2.5">
                {c.lines.map((w, j) => (
                  <div key={j} className={`h-3 ${j === 0 ? "bg-ink" : "bg-ink/80"}`} style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-orange" />
                {c.top ? "new post" : "archive"}
              </div>
            </div>
          ))}
        </a>
        <p className="note mt-6 text-center text-lg lg:text-right">titles redacted. read them on the blog</p>
        </div>
      </div>
    </section>
  );
}
