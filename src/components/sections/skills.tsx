import { SKILL_GROUPS } from "@/data/constants";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const SkillsSection = ({ interactive = false }: { interactive?: boolean }) => {
  return (
    <SectionWrapper id="skills" className="relative w-full py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <SectionHeader id="skills" title="Tech Stack" desc="The tools I use to ship production software and AI systems." className="mb-8 sm:mb-12 md:mb-16" />
        {interactive && (
          <div className="h-[55dvh] md:h-[65dvh] pointer-events-none text-center text-muted-foreground text-sm">
            Explore the interactive 3D keyboard, or browse the complete stack below.
          </div>
        )}
        <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className="rounded-xl border bg-card text-card-foreground p-5 shadow-sm">
              <h3 className="text-lg font-semibold mb-3">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => <li key={skill} className="rounded-full border bg-secondary/40 px-3 py-1 text-xs">{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
