import Link from "next/link";
import { config } from "@/data/config";
import { EXPERIENCE, SKILL_GROUPS } from "@/data/constants";

export default function AboutPage() {
  return (
    <main className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10 pt-28 pb-20 space-y-10">
      <header className="rounded-xl border bg-card p-6 sm:p-10">
        <p className="text-sm text-muted-foreground">Software engineer and applied AI engineer</p>
        <h1 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">{config.author}</h1>
        <p className="leading-relaxed">I build production SaaS features at 99 Technologies, and lead the AI and backend architecture at Anthrove, the company behind Meddixa. I work across TypeScript, React, NestJS, Python, FastAPI and PostgreSQL, with a focus on reliable systems and practical AI integrations.</p>
        <div className="flex flex-wrap gap-4 mt-5 text-sm underline">
          <a href={`mailto:${config.email}`}>Email</a>
          <a href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={config.social.github} target="_blank" rel="noreferrer">GitHub</a>
          <Link href="/#projects">Projects</Link>
        </div>
      </header>
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Experience</h2>
        {EXPERIENCE.map((role) => (
          <article key={role.id} className="rounded-lg border bg-card p-5">
            <h3 className="text-lg font-semibold">{role.title} · {role.company}</h3>
            <p className="text-sm text-muted-foreground">{role.startDate}{role.endDate ? ` – ${role.endDate}` : ""}</p>
            <ul className="mt-3 ml-5 list-disc space-y-1 text-sm">{role.description.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </section>
      <section className="rounded-lg border bg-card p-5">
        <h2 className="text-2xl font-bold mb-2">Education & recognition</h2>
        <h3 className="font-semibold">BS Computer Science · Ghulam Ishaq Khan Institute</h3>
        <p className="text-sm text-muted-foreground">Graduated June 2026 · With Distinction · CGPA 3.60/4.00</p>
        <p className="mt-3 text-sm">GIK Merit Scholarship recipient, five Dean’s Honor Awards, winner of the Trillet Voice AI Hackathon, and first place in the Computer Science department for Meddixa at GIKI.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Technical skills</h2>
        {SKILL_GROUPS.map((g) => <p key={g.title} className="text-sm"><strong>{g.title}:</strong> {g.skills.join(" · ")}</p>)}
      </section>
    </main>
  );
}
