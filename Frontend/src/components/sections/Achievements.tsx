import { useState, useMemo } from "react";
import AchievementName from "../cards/AchievementName";
import AchievementCard from "../cards/AchievementCard";
import achievements from "../../data/achievements.json";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SPRING_HOUSE, SPRING_SNAPPY, CROSS_FADE } from "../../utils/motion";

export default function Achievements() {
  const [currentId, setCurrentId] = useState(1);
  const reduceMotion = useReducedMotion();
  const currentAchievement = useMemo(() => {
    return achievements.find((a) => a.id === currentId);
  }, [currentId]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? CROSS_FADE : SPRING_HOUSE,
    },
  };

  return (
    <section
      id="achievements"
      className="section-shell section-alt text-neutral-900"
    >
      <div className="section-container">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className="section-eyebrow">Recognition</p>
        <h2 className="section-title mt-3">Achievements</h2>
        <p className="section-subtitle mt-4">
          Here are some of my notable achievements and certificates.
        </p>
      </motion.div>

      {/* Container */}
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
        {/* Achievement Names List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-1 space-y-2.5"
          id="achievementsNameDiv"
        >
          {achievements.map((achievement) => (
            <motion.div key={achievement.id} variants={itemVariants}>
              <AchievementName
                achievement={achievement}
                isActive={achievement.id === currentId}
                setCurrentId={setCurrentId}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Achievement Details */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? CROSS_FADE : SPRING_HOUSE}
          viewport={{ once: true, amount: 0.2 }}
          className="card-surface col-span-1 p-6 sm:p-8 md:col-span-2"
          id="achievementsDetailsDiv"
        >
          <AnimatePresence mode="popLayout"initial={false}>
            {currentAchievement && (
              <motion.div
                key={currentAchievement.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                transition={reduceMotion ? CROSS_FADE : SPRING_SNAPPY}
              >
                <AchievementCard achievement={currentAchievement} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
