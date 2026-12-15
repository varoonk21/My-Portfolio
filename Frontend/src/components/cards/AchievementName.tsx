interface Achievement {
  id: number;
  name: string;
  place: string;
}

interface Props {
  achievement: Achievement;
  isActive: boolean;
  setCurrentId: (id: number) => void;
}

export default function AchievementName({ achievement, isActive, setCurrentId }: Props) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => setCurrentId(achievement.id)}
      className={`pressable pressable-lg min-h-11 w-full rounded-[1rem] border p-4 text-left sm:p-5 ${
        isActive
          ? "border-black/10 bg-white shadow-[var(--shadow-soft)]"
          : "border-transparent hover:border-black/10 hover:bg-white/70"
      }`}
    >
      <span className="cabinet block text-base font-semibold tracking-[-0.01em] text-neutral-900">
        {achievement.name}
      </span>
      <span className="mt-1 hidden text-sm leading-relaxed text-neutral-600 sm:block">
        {achievement.place}
      </span>
    </button>
  );
}
