type SkillBadgeProps = {
  label: string;
};

export function SkillBadge({ label }: SkillBadgeProps) {
  return (
    <span className="inline-flex rounded-sm border border-line bg-surface px-3 py-1.5 text-sm text-ink">
      {label}
    </span>
  );
}
