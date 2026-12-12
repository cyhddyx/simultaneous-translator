import { memo } from "react";

const bars = [4, 8, 12, 6, 10, 16, 8, 12, 18, 14, 6, 12, 16, 10, 6, 10, 6, 4];

// A decorative activity indicator, not an audio level meter.
export const PixelWaveform = memo(function PixelWaveform({
  active,
  transcribing,
}: {
  active: boolean;
  transcribing: boolean;
}) {
  return (
    <svg className="pixel-wave" viewBox="0 0 72 20" aria-hidden="true"
      data-active={active} data-transcribing={transcribing} shapeRendering="crispEdges">
      {bars.map((height, index) => (
        <rect key={index} x={index * 4 + 1} y={10 - height / 2} width="2" height={height}
          style={{ animationDelay: `-${(index * 130) % 960}ms` }} />
      ))}
    </svg>
  );
});
