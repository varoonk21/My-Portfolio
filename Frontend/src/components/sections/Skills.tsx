import React from "react";
import { Icon } from "@iconify/react";
import skills from "../../data/skills.json";

type Skill = {
  name: string;
  icon: string;
};

const Skills: React.FC = () => {
  return (
    <section id="skills"className="section-shell bg-white">
      <div className="section-container text-center">
        <p className="section-eyebrow">Toolbox</p>
        <h2 className="section-title mt-3">Skills &amp; Tools</h2>
        <p className="section-subtitle mx-auto mt-4">
          Technologies and creative tools I use to build full-stack web products and digital content.
        </p>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {skills.map((skill: Skill) => (
            <li
              key={skill.name}
              className="card-surface flex flex-col items-center justify-center gap-3 px-4 py-7"
            >
              <Icon icon={skill.icon} width="40"aria-hidden="true"/>
              <span className="text-sm font-semibold tracking-[-0.01em] text-neutral-700">{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
