"use client";

const HEIGHTS = [8, 16, 12, 20, 14, 10, 18, 6, 14, 22, 10, 16];

export function WaveBars({ playing }: { playing: boolean }) {
  return (
    <div className="flex h-6 items-center gap-0.5">
      {HEIGHTS.map((h, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-foreground transition-all duration-300 ${
            playing ? "animate-pulse" : ""
          }`}
          style={{
            height: playing ? `${h}px` : "4px",
            opacity: playing ? 0.6 : 0.2,
            animationDelay: `${i * 50}ms`,
          }}
        />
      ))}
    </div>
  );
}
