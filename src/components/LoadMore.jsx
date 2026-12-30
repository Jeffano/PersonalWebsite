import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExpandMoreRounded } from "@mui/icons-material";

// Shared by the Experience and Projects sections

// Eases a section's height as items are added or removed, so the sections below glide instead of jumping
const HeightFrame = styled.div`
  width: 100%;
  transition: height 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const SmoothHeight = ({ children }) => {
  const contentRef = useRef(null);
  const [height, setHeight] = useState();

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setHeight(entry.contentRect.height)
    );
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <HeightFrame style={{ height }}>
      <div ref={contentRef}>{children}</div>
    </HeightFrame>
  );
};

const LoadMoreRow = styled(motion.div)`
  display: flex;
  justify-content: center;
  padding-top: 36px;
`;

const LoadMoreButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 48px;
  padding: 0 20px 0 26px;
  border-radius: 999px;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.primary + "33"};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.primary};
      color: ${({ theme }) => theme.bg};
    }
  }
`;

// Place inside SmoothHeight, after the list it expands
export const LoadMore = ({ show, onClick }) => {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {show && (
        <LoadMoreRow
          key="load-more"
          layout={reduceMotion ? false : "position"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{
            layout: { type: "spring", duration: 0.55, bounce: 0.12 },
          }}
        >
          <LoadMoreButton type="button" onClick={onClick}>
            Load more
            <ExpandMoreRounded fontSize="small" />
          </LoadMoreButton>
        </LoadMoreRow>
      )}
    </AnimatePresence>
  );
};
