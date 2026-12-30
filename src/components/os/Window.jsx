import React, { memo, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useOS } from "./OSContext";
import { DOCK_SPACE, MENU_BAR_HEIGHT } from "./layout";

const MIN_WIDTH = 360;
const MIN_HEIGHT = 280;

const Frame = styled(motion.section)`
  position: absolute;
  outline: none;
  border-radius: ${({ $mobile }) => ($mobile ? "14px 14px 0 0" : "14px")};
  color: ${({ theme }) => theme.text};
  box-shadow: ${({ theme, $active }) => ($active ? theme.shadow : theme.shadowIdle)};
`;

const Body = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  /* Apps lay out by window width, not screen width */
  container-type: inline-size;
  -webkit-backdrop-filter: blur(30px) saturate(170%);
  backdrop-filter: blur(30px) saturate(170%);
  [data-drag] {
    user-select: none;
    -webkit-user-select: none;
  }
`;

const Lights = styled.div`
  position: absolute;
  z-index: 5;
  top: 11px;
  left: 10px;
  display: flex;
`;

const Light = styled.button`
  display: grid;
  place-items: center;
  width: 22px;
  height: 30px;
  &::before {
    content: "";
    grid-area: 1 / 1;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: ${({ $color }) => $color};
    box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.25);
  }
  svg {
    grid-area: 1 / 1;
    position: relative;
    width: 7px;
    height: 7px;
    opacity: 0;
    stroke: rgba(0, 0, 0, 0.6);
    stroke-width: 1.6;
    stroke-linecap: round;
  }
  ${Lights}:hover & svg,
  &:focus-visible svg {
    opacity: 1;
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    border-radius: 6px;
  }
`;

const Handle = styled.div`
  position: absolute;
  z-index: 6;
  touch-action: none;
`;

const HANDLES = [
  { edge: "n", style: { top: -4, left: 10, right: 10, height: 7, cursor: "ns-resize" } },
  { edge: "s", style: { bottom: -4, left: 10, right: 10, height: 8, cursor: "ns-resize" } },
  { edge: "w", style: { left: -4, top: 10, bottom: 10, width: 7, cursor: "ew-resize" } },
  { edge: "e", style: { right: -4, top: 10, bottom: 10, width: 7, cursor: "ew-resize" } },
  { edge: "nw", style: { left: -5, top: -5, width: 14, height: 14, cursor: "nwse-resize" } },
  { edge: "ne", style: { right: -5, top: -5, width: 14, height: 14, cursor: "nesw-resize" } },
  { edge: "sw", style: { left: -5, bottom: -5, width: 14, height: 14, cursor: "nesw-resize" } },
  { edge: "se", style: { right: -5, bottom: -5, width: 14, height: 14, cursor: "nwse-resize" } },
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

const defaultRect = ({ width, height, dx, dy }, { vw, vh }) => {
  const space = vh - MENU_BAR_HEIGHT - DOCK_SPACE;
  const w = Math.min(width, vw - 32);
  const h = Math.min(height, space - 16);
  return {
    w,
    h,
    x: clamp((vw - w) / 2 + dx, 16, vw - w - 16),
    y: clamp(MENU_BAR_HEIGHT + (space - h) / 2 + dy, MENU_BAR_HEIGHT + 8, vh - DOCK_SPACE - h),
  };
};

// Dragging re-renders the frame on every move; the app inside does not need to
const Content = memo(({ Component, payload }) => <Component payload={payload} />);

const Window = ({ app, viewport, zIndex }) => {
  const { windows, activeId, focus, close, minimize, zoom } = useOS();
  // While a closed window animates out, it is no longer in `windows`
  const lastState = useRef(windows[app.id]);
  if (windows[app.id]) lastState.current = windows[app.id];
  const { minimized, zoomed, payload } = lastState.current;

  const { vw, vh, isMobile } = viewport;
  const [rect, setRect] = useState(() => defaultRect(app, viewport));
  const frame = useRef(null);
  const active = activeId === app.id;

  useEffect(() => {
    // Leave focus alone if the app already took it (e.g. the Terminal prompt)
    if (active && !frame.current.contains(document.activeElement)) {
      frame.current.focus({ preventScroll: true });
    }
  }, [active]);

  const full = {
    x: 0,
    y: MENU_BAR_HEIGHT,
    w: vw,
    h: vh - MENU_BAR_HEIGHT - (isMobile ? 76 : DOCK_SPACE),
  };
  const fixed = isMobile || zoomed;
  const box = fixed
    ? full
    : {
        w: Math.min(rect.w, vw),
        h: Math.min(rect.h, vh - MENU_BAR_HEIGHT),
        x: clamp(rect.x, 90 - rect.w, vw - 90),
        y: clamp(rect.y, MENU_BAR_HEIGHT, vh - 60),
      };

  // Follows the pointer until release, passing the distance moved to `update`
  const track = (event, update) => {
    const { clientX, clientY, pointerId } = event;
    const target = event.currentTarget;
    target.setPointerCapture(pointerId);
    const move = (e) => update(e.clientX - clientX, e.clientY - clientY);
    const stop = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", stop);
      target.removeEventListener("pointercancel", stop);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", stop);
    target.addEventListener("pointercancel", stop);
  };

  const isDragArea = (target) =>
    target.closest("[data-drag]") && !target.closest("button, a, input, textarea");

  const startDrag = (event) => {
    if (fixed || event.button !== 0 || !isDragArea(event.target)) return;
    track(event, (dx, dy) =>
      setRect({
        ...box,
        x: clamp(box.x + dx, 90 - box.w, vw - 90),
        y: clamp(box.y + dy, MENU_BAR_HEIGHT, vh - 60),
      })
    );
  };

  const startResize = (event, edge) => {
    if (event.button !== 0) return;
    event.preventDefault();
    track(event, (dx, dy) => {
      const next = { ...box };
      if (edge.includes("e")) next.w = Math.max(MIN_WIDTH, box.w + dx);
      if (edge.includes("s")) next.h = Math.max(MIN_HEIGHT, box.h + dy);
      if (edge.includes("w")) {
        next.w = Math.max(MIN_WIDTH, box.w - dx);
        next.x = box.x + box.w - next.w;
      }
      if (edge.includes("n")) {
        next.h = clamp(box.h - dy, MIN_HEIGHT, box.y + box.h - MENU_BAR_HEIGHT);
        next.y = box.y + box.h - next.h;
      }
      setRect(next);
    });
  };

  // Minimized windows shrink into their Dock icon
  const dockOffset = () => {
    const icon = document.getElementById(`dock-${app.id}`)?.getBoundingClientRect();
    if (!icon) return { x: 0, y: vh / 2 };
    return {
      x: icon.left + icon.width / 2 - (box.x + box.w / 2),
      y: icon.top + icon.height / 2 - (box.y + box.h / 2),
    };
  };

  return (
    <Frame
      ref={frame}
      role="dialog"
      aria-label={app.name}
      tabIndex={-1}
      $active={active}
      $mobile={isMobile}
      style={{ left: box.x, top: box.y, width: box.w, height: box.h, zIndex }}
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={
        minimized
          ? { ...dockOffset(), scale: 0.06, opacity: 0, transitionEnd: { visibility: "hidden" } }
          : { x: 0, y: 0, scale: 1, opacity: 1, visibility: "visible" }
      }
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={{ type: "spring", duration: 0.4, bounce: 0.12 }}
      onPointerDownCapture={() => focus(app.id)}
    >
      <Body
        onPointerDown={startDrag}
        onDoubleClick={(e) => !isMobile && isDragArea(e.target) && zoom(app.id)}
      >
        <Lights>
          <Light $color="#FF5F57" aria-label={`Close ${app.name}`} onClick={() => close(app.id)}>
            <svg viewBox="0 0 8 8"><path d="m1 1 6 6m0-6L1 7" /></svg>
          </Light>
          <Light $color="#FEBC2E" aria-label={`Minimize ${app.name}`} onClick={() => minimize(app.id)}>
            <svg viewBox="0 0 8 8"><path d="M.5 4h7" /></svg>
          </Light>
          {!isMobile && (
            <Light $color="#28C840" aria-label={`Zoom ${app.name}`} onClick={() => zoom(app.id)}>
              <svg viewBox="0 0 8 8"><path d="M.5 4h7M4 .5v7" /></svg>
            </Light>
          )}
        </Lights>
        <Content Component={app.Component} payload={payload} />
      </Body>
      {!fixed &&
        HANDLES.map(({ edge, style }) => (
          <Handle key={edge} style={style} onPointerDown={(e) => startResize(e, edge)} />
        ))}
    </Frame>
  );
};

export default Window;
