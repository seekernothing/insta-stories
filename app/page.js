"use client";

import { useState } from "react";
import StoryList from "@/components/StoryList";
import StoryViewer from "@/components/StoryViewer";
import stories from "@/utils/stories";

export default function Home() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [seenStories, setSeenStories] = useState([]);
  const [storiesData] = useState(stories);

  function handleStoryClick(index) {
    setActiveStoryIndex(index);
  }

  function handleClose() {
    setActiveStoryIndex(null);
  }

  function handleStorySeen(storyId) {
    if (!seenStories.includes(storyId)) {
      setSeenStories([...seenStories, storyId]);
    }
  }

  return (
    <main className="bg-black min-h-screen max-w-[430px] mx-auto">
      <div className="flex items-center px-4 py-3 border-b border-neutral-800">
        <span className="text-white text-2xl font-bold font-sans">Instagram</span>
      </div>

      <StoryList
        stories={storiesData}
        onStoryClick={handleStoryClick}
        seenStories={seenStories}
      />

      {activeStoryIndex !== null && (
        <StoryViewer
          stories={storiesData}
          startIndex={activeStoryIndex}
          onClose={handleClose}
          onStorySeen={handleStorySeen}
        />
      )}
    </main>
  );
}