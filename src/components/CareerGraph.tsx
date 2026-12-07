import { branches, commits, experience } from "@content";
import { layoutGraph } from "@/lib/git-graph/layout";
import { GitGraph } from "./GitGraph";
import { Section } from "./Section";
import { Timeline } from "./Timeline";

export function CareerGraph() {
  // "Joined" nodes carry the role's highlights and period from experience.ts.
  const enriched = commits.map((c) => {
    if (c.kind !== "branch") return c;
    const role = experience.find((r) => r.branch === c.branch);
    return role ? { ...c, highlights: c.highlights ?? role.bullets, stack: c.stack ?? role.stack, period: c.period ?? role.period } : c;
  });
  const layout = layoutGraph(branches, enriched, "oldest-first");
  return (
    <Section id="history" eyebrow="experience" title="Where I have worked" intro="Newest first. The same career is also available as a git graph below.">
      <Timeline />
      <details className="group mt-12 rounded-xl border border-border bg-card">
        <summary className="cursor-pointer select-none px-5 py-4 font-mono text-sm text-muted transition-colors hover:text-fg">
          <span className="text-accent">$</span> git log --graph <span className="ml-2 text-xs">(view the career as a repository)</span>
        </summary>
        <div className="border-t border-border p-3 sm:p-5">
          <GitGraph branches={branches} layout={layout} />
        </div>
      </details>
    </Section>
  );
}
