"use client";

import { useState, useEffect, useRef } from "react";
import "./StoryViewer.css";

export default function StoryViewer({ stories, startIndex, onClose, onStorySeen }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const timerRef = useRef(null);

  var currentStory = stories[currentIndex];

  useEffect(() => {
    setImageLoaded(false);
    setAnimationKey((prev) => prev + 1);
    onStorySeen(currentStory.id);
  }, [currentIndex]);

  useEffect(() => {
    if (!imageLoaded) return;

    timerRef.current = setTimeout(() => {
      goToNext();
    }, 5000);

    return () => {
      clearTimeout(timerRef.current);
    };
  }, [imageLoaded, currentIndex]);

  function goToNext() {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  }

  function goToPrev() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function handleTap(e) {
    var screenWidth = window.innerWidth;
    var tapX = e.clientX;

    if (tapX < screenWidth / 2) {
      goToPrev();
    } else {
      goToNext();
    }
  }

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black z-[9999] flex flex-col">


      <div className="absolute top-0 left-0 right-0 z-10 flex gap-1 px-2 pt-2">
        {stories.map((story, index) => (
          <div
            key={story.id}
            className="flex-1 h-[2px] bg-white/30 rounded-full overflow-hidden"
          >
            {index < currentIndex && (
              <div className="w-full h-full bg-white" />
            )}
            {index === currentIndex && imageLoaded && (
              <div key={animationKey} className="h-full bg-white progress-fill" />
            )}
          </div>
        ))}
      </div>

      <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3 pt-6 pb-3 bg-gradient-to-b from-black/50 to-transparent">
        <img
          src={currentStory.avatar}
          alt={currentStory.username}
          className="w-8 h-8 rounded-full border border-white object-cover"
        />
        <span className="text-white text-[13px] font-semibold font-sans">
          {currentStory.username}
        </span>
        <span className="text-white/60 text-xs font-sans">now</span>
        <button
          onClick={onClose}
          className="ml-auto bg-transparent border-0 text-white text-xl cursor-pointer leading-none"
        >
          ✕
        </button>
      </div>

      <div className="w-full h-full relative">
        {!imageLoaded && <div className="spinner" />}

        <img
          key={currentStory.id}
          src={currentStory.image}
          alt="story"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover story-fade ${imageLoaded ? "block" : "hidden"}`}
        />
      </div>

      <div
        onClick={handleTap}
        className="absolute top-0 left-0 w-full h-full z-[5]"
      />
    </div>
  );
}