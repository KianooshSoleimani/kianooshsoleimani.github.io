import { experience } from "@content";
import { Reveal } from "./Reveal";

const SHOW = 3;

/** Clean experience timeline: dates in one fixed column, three headline bullets per role, the rest on demand. */
export function Timeline() {
  return (
    <ol className="relative">
      <span className="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[190px]" aria-hidden />
      {experience.map((r, idx) => {
        const current = /present/i.test(r.period);
        const [from, to] = r.period.split(" – ");
        const extra = r.bullets.slice(SHOW);
        return (
          <li key={r.company + r.period} className="relative pb-10 pl-8 last:pb-0 md:grid md:grid-cols-[170px_1fr] md:gap-x-12 md:pl-0">
            <Reveal delay={idx * 40} className="contents">
              <div className="mb-1 md:mb-0 md:pt-0.5 md:text-right">
                <p className="font-mono text-xs font-medium text-fg">{from}</p>
                <p className="font-mono text-xs text-muted">{to}</p>
              </div>
              <span
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-bg md:left-[183px] ${current ? "border-accent shadow-[0_0_0_4px_var(--accent-soft)]" : "border-border"}`}
                aria-hidden
              />
              <div className="md:pl-6">
                <h3 className="text-lg font-semibold leading-snug">
                  {r.title} <span className="text-muted">·</span> <span className="text-accent">{r.company}</span>
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {r.location} — {r.context}
                </p>
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                  {r.bullets.slice(0, SHOW).map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                {extra.length ? (
                  <details className="group mt-2">
                    <summary className="cursor-pointer select-none text-sm text-accent hover:underline">
                      <span className="group-open:hidden">Show {extra.length} more</span>
                      <span className="hidden group-open:inline">Show less</span>
                    </summary>
                    <ul className="mt-2 space-y-2 text-[15px] leading-relaxed">
                      {extra.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : null}
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                  {r.stack.slice(0, 8).map((s) => (
                    <li key={s} className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
