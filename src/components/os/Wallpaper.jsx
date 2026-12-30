import React from "react";
import styled, { useTheme } from "styled-components";

const Svg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
`;

// Ridges from far to near, each painted over the last
const RIDGES = [
  "M0 560C160 470 300 520 440 470S720 380 900 460s300 20 420-30 200-30 280 10V1000H0Z",
  "M0 660C180 600 280 520 460 570s260 110 440 50 260-140 420-110 200 70 280 60V1000H0Z",
  "M0 730c140 30 300-60 480-30s300 100 500 40 300-130 620-60V1000H0Z",
  "M0 850c200-90 380-70 560-30s380 50 560-10 320-60 480-10V1000H0Z",
];

const SCENES = {
  light: {
    sky: ["#83D7EA", "#C9E8E6", "#F0EFE0"],
    ridges: ["#A9D8E2", "#6FB0D3", "#4688BD", "#304B8E"],
    disc: "#FFFDF0",
  },
  dark: {
    sky: ["#0B1022", "#18244A", "#34508F"],
    ridges: ["#2C4681", "#213668", "#17264D", "#0D1630"],
    disc: "#F0EFE0",
  },
};

// Scattered but the same on every render
const scatter = (n) => Math.abs(Math.sin(n) * 43758.5453) % 1;
const STARS = Array.from({ length: 80 }, (_, i) => ({
  cx: scatter(i + 1) * 1600,
  cy: scatter(i + 101) * 430,
  r: 0.7 + (i % 4) * 0.35,
}));

const Wallpaper = () => {
  const { name } = useTheme();
  const { sky, ridges, disc } = SCENES[name];
  return (
    <Svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="0.6">
          {sky.map((color, i) => (
            <stop key={color} offset={i / 2} stopColor={color} />
          ))}
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor={disc} stopOpacity="0.6" />
          <stop offset="1" stopColor={disc} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      {name === "dark" &&
        STARS.map((star) => <circle key={star.cx} {...star} fill="#fff" opacity="0.7" />)}
      <circle cx="1130" cy="300" r="260" fill="url(#glow)" />
      <circle cx="1130" cy="300" r="74" fill={disc} />
      {ridges.map((color, i) => (
        <path key={color} d={RIDGES[i]} fill={color} />
      ))}
    </Svg>
  );
};

export default Wallpaper;
