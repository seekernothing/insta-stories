"use client";

export default function StoryList({ stories, onStoryClick, seenStories }) {
  return (
    <div className="flex overflow-x-auto gap-3 px-4 py-3 bg-black border-b border-neutral-800 scrollbar-hide">
      <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }`}</style>

      {stories.map((story, index) => {
        var isSeen = seenStories.includes(story.id);

        return (
          <div
            key={story.id}
            onClick={() => onStoryClick(index)}
            className="flex flex-col items-center gap-1 cursor-pointer min-w-[66px]"
          >
            <div
              className={`w-[66px] h-[66px] rounded-full p-[2px] ${
                isSeen
                  ? "bg-neutral-600"
                  : "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
              }`}
            >
              <div className="w-full h-full rounded-full border-2 border-black overflow-hidden">
                <img
                  src={story.avatar}
                  alt={story.username}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <span
              className={`text-[11px] max-w-[66px] overflow-hidden text-ellipsis whitespace-nowrap text-center font-sans ${
                isSeen ? "text-neutral-500" : "text-white"
              }`}
            >
              {story.username}
            </span>
          </div>
        );
      })}
    </div>
  );
}