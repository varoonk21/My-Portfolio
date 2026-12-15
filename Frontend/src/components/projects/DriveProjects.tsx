import { useState } from "react";
import { Icon } from "@iconify/react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SPRING_SNAPPY, CROSS_FADE } from "../../utils/motion";

import { useDriveVideos, type VideoType } from "../../hooks/useDriveVideos";
import Videos from "../../data/videos.json";

/* Snapshot of the Drive catalogue in src/data/videos.json, used as a
   fallback when the backend fetch fails or returns nothing (e.g. CORS
   or backend down), so the Video tab never sits empty. Live Drive
   results take precedence when they load. */
interface ManualVideo {
  title: string;
  category: VideoType;
  driveId: string;
}
const MANUAL_VIDEOS = Videos.entries as ManualVideo[];

// Sub-tab definitions
const VIDEO_SUB_TABS: { id: VideoType; label: string; icon: string }[] = [
  { id: "reels", label: "Reels", icon: "heroicons:film" },
  { id: "videos", label: "Videos", icon: "heroicons:play-circle" },
  { id: "motion", label: "Motion", icon: "heroicons:sparkles" },
];

export default function DriveProjects() {
  const [activeSubTab, setActiveSubTab] = useState<VideoType>("reels");
  const reduceMotion = useReducedMotion();

  // Call the custom hook - this will immediately return cached data if it has already been fetched!
  const { data, loading, error } = useDriveVideos();

  // Get the current list of videos for the selected tab
  const fetchedVideos = data?.[activeSubTab] || [];
  const manualVideos = MANUAL_VIDEOS.filter((v) => v.category === activeSubTab).map(
    (v) => ({ id: { videoId: v.driveId }, snippet: { title: v.title } }),
  );
  const videos = fetchedVideos.length > 0 ? fetchedVideos : manualVideos;
  const hasVideos = videos.length > 0;

  return (
    <div className="w-full">
      {/* Sub-tabs */}
      <div role="tablist"aria-label="Video categories"className="mb-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-black/[0.06] p-1">
        {VIDEO_SUB_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeSubTab === tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`pressable flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold tracking-[-0.01em]
              ${
                activeSubTab === tab.id
                  ? "bg-white text-neutral-900 shadow-[0_1px_4px_rgb(0_0_0/0.12)]"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
          >
            <Icon icon={tab.icon} width="16"aria-hidden="true"/>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading && manualVideos.length === 0 ? (
        <div
          className={`grid justify-items-center gap-6 w-full ${
            activeSubTab === "reels"
              ? "grid-cols-1 sm:grid-cols-3 lg:grid-cols-5"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {[...Array(activeSubTab === "reels" ? 5 : 6)].map((_, i) => (
            <div
              key={i}
              className={`w-full rounded-[1.5rem] bg-neutral-200 animate-pulse ${activeSubTab === "reels" ? "aspect-9/16 max-w-[280px]" : "aspect-video"}`}
            />
          ))}
        </div>
      ) : (error || !hasVideos) && manualVideos.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-neutral-600">
          <div className="w-16 h-16 rounded-full bg-black/[0.06] flex items-center justify-center">
            <Icon icon="heroicons:video-camera-slash"width="28"aria-hidden="true"/>
          </div>
          <div className="text-center">
            <p className="font-semibold text-neutral-700">
              {activeSubTab === "reels" ? "Reels" : activeSubTab === "videos" ? "Videos" : "Motion work"} coming soon
            </p>
            <p className="text-sm mt-1">New work in this category will appear here shortly.</p>
          </div>
        </div>
      ) : (
        <AnimatePresence mode="popLayout"initial={false}>
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            transition={reduceMotion ? CROSS_FADE : SPRING_SNAPPY}
            className={`grid justify-items-center gap-6 w-full ${
              activeSubTab === "reels"
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {videos.map((video) => (
              <div
                key={video.id.videoId}
                className={`relative mx-auto group overflow-hidden w-full rounded-[1.5rem] bg-black shadow-[var(--shadow-lift)] ${activeSubTab === "reels" ? "aspect-9/16 max-w-[280px]" : "aspect-video"}`}
              >
                <iframe
                  title={video.snippet.title}
                  loading="lazy"
                  src={`https://drive.google.com/file/d/${video.id.videoId}/preview`}
                  allowFullScreen
                  className={
                    activeSubTab === "reels"
                      ? "absolute top-0 left-0 w-[200%] h-[200%] border-0 origin-top-left scale-50"
                      : "absolute top-0 left-0 w-full h-full border-0 transform scale-[1.02]"
                  }
                ></iframe>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
