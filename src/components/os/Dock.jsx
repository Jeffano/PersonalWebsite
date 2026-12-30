import React, { useRef } from "react";
import styled from "styled-components";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Bio } from "../../data/constants";
import { APPS } from "./apps";
import AppIcon from "./AppIcon";
import { useOS } from "./OSContext";

const SIZE = 50;
const MAGNIFIED = 76;
const REACH = 130;

const Bar = styled.nav`
  position: absolute;
  z-index: 900;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: flex-end;
  gap: ${({ $mobile }) => ($mobile ? "7px" : "10px")};
  height: ${({ $mobile }) => ($mobile ? 60 : 68)}px;
  padding: 0 10px 10px;
  border-radius: 22px;
  background: ${({ theme }) => theme.bar};
  box-shadow: inset 0 0 0 1px ${({ theme }) => theme.rim}, 0 10px 34px rgba(10, 20, 50, 0.3);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  backdrop-filter: blur(24px) saturate(180%);
`;

const Divider = styled.span`
  align-self: center;
  width: 1px;
  height: 40px;
  margin: 8px 0 0;
  background: ${({ theme }) => theme.line};
`;

const Label = styled.span`
  position: absolute;
  bottom: calc(100% + 12px);
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 11px;
  border-radius: 8px;
  font-size: 13px;
  white-space: nowrap;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) => theme.popover};
  box-shadow: 0 3px 12px rgba(10, 20, 50, 0.3);
  opacity: 0;
  pointer-events: none;
`;

const Item = styled(motion.div)`
  position: relative;
  flex-shrink: 0;
  > a,
  > button {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 23%;
    -webkit-tap-highlight-color: transparent;
  }
  > :focus-visible {
    outline: 3px solid ${({ theme }) => theme.accent};
    outline-offset: 2px;
  }
  > :active {
    filter: brightness(0.75);
  }
  > :focus-visible + ${Label} {
    opacity: 1;
  }
  @media (hover: hover) {
    &:hover ${Label} {
      opacity: 1;
    }
  }
`;

const Dot = styled.span`
  position: absolute;
  bottom: -7px;
  left: calc(50% - 2px);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${({ theme }) => theme.text};
`;

const DockItem = ({ id, name, pointerX, size, running, href, onClick }) => {
  const ref = useRef(null);
  const distance = useTransform(pointerX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.left - bounds.width / 2 : Infinity;
  });
  const target = useTransform(distance, [-REACH, 0, REACH], [size, MAGNIFIED, size]);
  const width = useSpring(target, { mass: 0.1, stiffness: 180, damping: 14 });

  return (
    <Item ref={ref} id={`dock-${id}`} style={{ width, height: width }}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}>
          <AppIcon id={id} />
        </a>
      ) : (
        <button type="button" aria-label={name} onClick={onClick}>
          <AppIcon id={id} />
        </button>
      )}
      <Label aria-hidden="true">{name}</Label>
      {running && <Dot />}
    </Item>
  );
};

const Dock = ({ isMobile, vw }) => {
  const { windows, activeId, open, minimize } = useOS();
  const pointerX = useMotionValue(Infinity);
  const reduceMotion = useReducedMotion();
  const size = isMobile ? Math.min(44, (vw - 16 - 20 - 7 * 6) / APPS.length) : SIZE;

  return (
    <Bar
      aria-label="Dock"
      $mobile={isMobile}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && !reduceMotion && !isMobile) pointerX.set(e.clientX);
      }}
      onPointerLeave={() => pointerX.set(Infinity)}
    >
      {APPS.map(({ id, name }) => (
        <DockItem
          key={`${id}-${size}`}
          id={id}
          name={name}
          size={size}
          pointerX={pointerX}
          running={Boolean(windows[id])}
          onClick={() => (activeId === id ? minimize(id) : open(id))}
        />
      ))}
      {/* On phones these links are in the Contact app instead */}
      {!isMobile && (
        <>
          <Divider />
          <DockItem id="github" name="GitHub" size={size} pointerX={pointerX} href={Bio.github} />
          <DockItem id="linkedin" name="LinkedIn" size={size} pointerX={pointerX} href={Bio.linkedin} />
        </>
      )}
    </Bar>
  );
};

export default Dock;
