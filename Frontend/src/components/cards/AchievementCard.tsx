import { Icon } from "@iconify/react";

interface Achievement {
  name: string;
  time: string;
  shortDesc: string;
  KeyAchievement: string[];
  url: string;
  place: string;
}

interface Props {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: Props) {
  return (
    <article>
      <p className="flex items-center gap-2 text-sm font-semibold text-neutral-600">
        <Icon icon="uil:calender"className="h-4 w-4"aria-hidden="true"/>
        {achievement.time}
      </p>
      <h3 className="card-title mt-2 text-2xl">
        {achievement.name}
      </h3>
      <a
        href={achievement.url}
        target="_blank"
        rel="noreferrer"
        className="pressable-text group -ml-1 inline-flex min-h-11 items-center rounded-[0.75rem] px-1 text-[15px] font-medium text-neutral-700 underline-offset-4 hover:text-neutral-900 hover:underline"
      >
        {achievement.place}
        <Icon
          icon="heroicons:arrow-up-right-16-solid"
          aria-hidden="true"
          className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>

      <p
        className="mt-2 text-[16px] leading-relaxed text-neutral-700"
        dangerouslySetInnerHTML={{ __html: achievement.shortDesc }}
      />
      <h4 className="meta-label mt-7">
        Key Achievements
      </h4>
      <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-neutral-700 marker:text-neutral-400">
        {achievement.KeyAchievement.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
