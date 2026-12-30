import React from "react";
import styled from "styled-components";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Portrait from "../../images/Jeffano.jpg";

const Tile = styled.span`
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 23%;
  background: ${({ $bg }) => $bg};
  box-shadow: inset 0 1px 0.5px rgba(255, 255, 255, 0.55),
    inset 0 -1px 1px rgba(0, 0, 0, 0.12), 0 3px 8px rgba(10, 20, 50, 0.28);
  > svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ICONS = {
  about: { bg: "#83D7EA", art: <img src={Portrait} alt="" draggable={false} /> },
  projects: {
    bg: "linear-gradient(#F7F6EA, #D9E8EA)",
    art: (
      <svg viewBox="0 0 100 100">
        <path d="M17 33a7 7 0 0 1 7-7h17l8 8h27a7 7 0 0 1 7 7v9H17z" fill="#304B8E" />
        <rect x="25" y="36" width="50" height="26" rx="3" fill="#fff" />
        <path d="M17 50a6 6 0 0 1 6-6h54a6 6 0 0 1 6 6v20a7 7 0 0 1-7 7H24a7 7 0 0 1-7-7z" fill="#4688BD" />
        <path d="m43 54-7 7 7 7m14-14 7 7-7 7" fill="none" stroke="#F0EFE0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  skills: {
    bg: "linear-gradient(#6E7C9E, #35415F)",
    art: (
      <svg viewBox="0 0 100 100" strokeLinecap="round">
        <path d="M22 31h56M22 50h56M22 69h56" stroke="#F0EFE0" strokeOpacity=".35" strokeWidth="6" />
        <path d="M22 31h36M22 50h16M22 69h44" stroke="#83D7EA" strokeWidth="6" />
        <g fill="#fff"><circle cx="60" cy="31" r="8" /><circle cx="38" cy="50" r="8" /><circle cx="68" cy="69" r="8" /></g>
      </svg>
    ),
  },
  experience: {
    bg: "#FCFBF5",
    art: (
      <svg viewBox="0 0 100 100" strokeLinecap="round">
        <path d="M0 0h100v29H0z" fill="#D9574A" />
        <path d="M30 15h40" stroke="#fff" strokeWidth="5" />
        <path d="M36 29v71M64 29v71" stroke="#17233F" strokeOpacity=".12" strokeWidth="1.5" />
        <path d="M18 45h30" stroke="#83D7EA" strokeWidth="10" />
        <path d="M38 63h28" stroke="#4688BD" strokeWidth="10" />
        <path d="M58 81h24" stroke="#304B8E" strokeWidth="10" />
      </svg>
    ),
  },
  education: {
    bg: "linear-gradient(#F6B45A, #E27F35)",
    art: (
      <svg viewBox="0 0 100 100">
        <path d="M50 33C41 25 29 24 17 27v44c12-3 24-2 33 6z" fill="#fff" />
        <path d="M50 33c9-8 21-9 33-6v44c-12-3-24-2-33 6z" fill="#FBEBD3" />
        <path d="M62 25v24l6-5 6 5V25z" fill="#304B8E" />
      </svg>
    ),
  },
  contact: {
    bg: "linear-gradient(#83D7EA, #3473B0)",
    art: (
      <svg viewBox="0 0 100 100">
        <rect x="16" y="28" width="68" height="46" rx="7" fill="#fff" />
        <path d="m19 33 26 22a8 8 0 0 0 10 0l26-22" fill="none" stroke="#4688BD" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  terminal: {
    bg: "linear-gradient(#2A3350, #10162A)",
    art: (
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="m22 34 16 14-16 14" stroke="#83D7EA" />
        <path d="M48 64h24" stroke="#F0EFE0" />
      </svg>
    ),
  },
  github: { bg: "linear-gradient(#3A4152, #171B26)", art: <FaGithub color="#fff" style={{ padding: "20%" }} /> },
  linkedin: { bg: "linear-gradient(#2F86D6, #0A5FAE)", art: <FaLinkedinIn color="#fff" style={{ padding: "23%" }} /> },
};

const AppIcon = ({ id }) => (
  <Tile $bg={ICONS[id].bg} aria-hidden="true">
    {ICONS[id].art}
  </Tile>
);

export default AppIcon;
