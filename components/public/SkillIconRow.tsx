import Image from "next/image";
import { getSkillIcon } from "@/lib/skill-icon";
import type { Skill } from "@/types/portfolio";

interface SkillIconRowProps {
  skills: Skill[];
}

export function SkillIconRow({ skills }: SkillIconRowProps) {
  if (skills.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3" role="list" aria-label="Skills and tools">
      {skills.map((skill, index) => (
        <div
          key={skill.id}
          role="listitem"
          className="group flex flex-col items-center gap-1.5 motion-safe:animate-scaleIn"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-portfolio-charcoal p-1.5 transition-transform hover:scale-110">
            {skill.icon_url ? (
              <Image
                src={skill.icon_url}
                alt={skill.name}
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
            ) : (() => {
              const Icon = getSkillIcon(skill.name);
              return Icon ? (
                <Icon
                  className="h-5 w-5"
                  style={{ color: skill.color_hex ?? undefined }}
                />
              ) : (
                <span
                  className="text-xs font-bold leading-none"
                  style={{ color: skill.color_hex ?? "#898D74" }}
                >
                  {skill.name.slice(0, 2).toUpperCase()}
                </span>
              );
            })()}
          </div>
          <span className="max-w-[64px] text-center text-[10px] leading-tight text-portfolio-textMuted">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}
