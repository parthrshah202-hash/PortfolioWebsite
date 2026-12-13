import React from 'react';
import { SkillGroup as SkillGroupType } from '@/types/content';
import Tag from '@/components/ui/Tag';
import { cn } from '@/lib/utils';

interface SkillGroupProps {
  group: SkillGroupType;
  isSelected: boolean;
  isDimmed: boolean;
  onToggle: (categoryId: string) => void;
  onHoverStart: (categoryId: string) => void;
  onHoverEnd: () => void;
}

export default function SkillGroup({
  group,
  isSelected,
  isDimmed,
  onToggle,
  onHoverStart,
  onHoverEnd,
}: SkillGroupProps) {
  return (
    <div
      onMouseEnter={() => onHoverStart(group.id)}
      onMouseLeave={onHoverEnd}
      className={cn(
        "flex flex-col gap-2.5 p-3.5 -mx-3.5 rounded-md border transition-all duration-200",
        isSelected
          ? "border-accent/60 bg-surface/60"
          : "border-transparent hover:bg-surface/35",
        isDimmed && "opacity-65"
      )}
    >
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={() => onToggle(group.id)}
        className={cn(
          "self-start font-sans font-semibold text-[0.9375rem] text-left rounded-sm transition-colors duration-150 cursor-pointer flex items-center gap-2",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          isSelected
            ? "text-accent-text"
            : "text-text-primary hover:text-accent-text"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "w-1.5 h-1.5 rounded-full transition-colors duration-150 shrink-0",
            isSelected ? "bg-accent" : "bg-border"
          )}
        />
        <span>{group.label}</span>
      </button>

      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <Tag
            key={skill.name}
            label={skill.name}
            className={cn(
              isSelected && "border-accent/50 bg-accent-tint/40"
            )}
          />
        ))}
      </div>
    </div>
  );
}
