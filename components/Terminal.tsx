"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";

type Line = { kind: "in" | "out"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: [
    "whoami      who is this",
    "ls          list what's on this site",
    "blog        open Cyber Track",
    "hire        start a website project",
    "contact     ways to reach me",
    "clear       clear the screen",
  ],
  whoami: ["prem gore: security researcher, ex full-stack developer, pune"],
  ls: ["projects/   infosec-bank   consistentsystem.com   sensai-path360", "           fined   real-estate   school-mgmt", "blog/       cyber-track"],
  contact: [profile.email, profile.linkedin.replace("https://www.", ""), profile.github.replace("https://", "")],
  hire: ["opening the contact form…"],
  blog: ["opening cybersecprem.hashnode.dev…"],
  "sudo rm -rf /": ["nice try. this incident has been logged."],
};

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: "type 'help' to see what you can run" }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [lines]);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((h) => [cmd, ...h].slice(0, 30));
    setHIndex(-1);
    if (cmd === "clear") return setLines([]);
    const out = COMMANDS[cmd] ?? [`command not found: ${cmd}. try 'help'`];
    setLines((l) => [...l, { kind: "in", text: raw }, ...out.map((text) => ({ kind: "out" as const, text }))]);
    if (cmd === "blog") window.open(profile.blog, "_blank", "noopener");
    if (cmd === "hire") document.getElementById("name")?.focus();
  }

  return (
    <div className="border border-night bg-night font-mono text-[0.88rem] leading-relaxed" onClick={() => input.current?.focus()}>
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-2 text-xs text-[#B9B3CC]">
        <span>prem@portfolio: ~</span>
        <span aria-hidden>bash</span>
      </div>
      <div ref={scroller} className="h-64 overflow-y-auto px-4 py-3" role="log" aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className={l.kind === "in" ? "text-white" : "whitespace-pre text-[#B9B3CC]"}>
            {l.kind === "in" ? <><span className="text-orange">$</span> {l.text}</> : l.text}
          </p>
        ))}
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            setValue("");
          }}
        >
          <label htmlFor="term" className="text-orange">$</label>
          <input
            id="term"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length) {
                e.preventDefault();
                const n = Math.min(hIndex + 1, history.length - 1);
                setHIndex(n);
                setValue(history[n]);
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                const n = hIndex - 1;
                setHIndex(Math.max(n, -1));
                setValue(n >= 0 ? history[n] : "");
              }
            }}
            className="w-full bg-transparent text-white caret-orange outline-none focus-visible:outline-none"
            autoComplete="off"
            spellCheck={false}
            aria-label="Terminal command"
          />
        </form>
      </div>
    </div>
  );
}
