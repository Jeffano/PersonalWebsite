import React, { useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@mui/material";
import { projects } from "../../data/constants";
import { glass, glassSurface } from "../../utils/glass";
import ProjectCard from "../cards/ProjectCard";
import { LoadMore, SmoothHeight } from "../LoadMore";

// Phones show the cards in one column, so they start with fewer of them
const PHONE = "(max-width: 560px)";
const INITIAL_COUNT = 8;
const INITIAL_COUNT_PHONE = 3;

const Container = styled.div`
  margin-top: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  padding: 0 16px;
  align-items: center;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1280px;
  gap: 12px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

const Title = styled.div`
  font-size: 52px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const ToggleButtonGroup = styled.div`
  ${glass}
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  padding: 5px;
  margin: 0 0 28px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  border-radius: 999px;
  isolation: isolate;
  /* On phones and tablets, show the filters as separate wrapping chips instead of one bar */
  @media (max-width: 960px) {
    gap: 8px;
    padding: 0;
    margin-bottom: 20px;
    font-size: 13px;
    background: none;
    border: none;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
`;

const ToggleButton = styled.button`
  position: relative;
  padding: 9px 18px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  @media (hover: hover) {
    &:hover {
      color: ${({ theme }) => theme.primary};
      background: ${({ theme }) => theme.primary + "0F"};
    }
  }
  @media (max-width: 960px) {
    /* Not the full glass: its stacking context would hide the sliding pill behind other chips */
    ${glassSurface}
    padding: 8px 14px;
  }
  ${({ $active, theme }) => $active && `&, &:hover { color: ${theme.bg}; }`}
`;

// Navy pill behind the active filter; framer-motion slides it between buttons through its layoutId.
// It sits above every button's background but below the labels.
const ActivePill = styled(motion.span)`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.22) 0%,
      rgba(255, 255, 255, 0) 50%,
      rgba(255, 255, 255, 0.08) 100%
    ),
    ${({ theme }) => theme.primary};
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.45),
    inset 0 -1px 1px rgba(255, 255, 255, 0.2),
    0 2px 8px ${({ theme }) => theme.primary + "40"};
  /* Cover the button's border when the filters are separate chips */
  @media (max-width: 960px) {
    inset: -1px;
  }
`;

const ToggleLabel = styled.span`
  position: relative;
  z-index: 2;
`;

const CardContainer = styled.div`
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  @media (max-width: 1100px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  @media ${PHONE} {
    grid-template-columns: minmax(0, 360px);
    justify-content: center;
  }
`;

// Stretches its card to the row height; framer-motion moves, adds and removes it when filtering
const CardSlot = styled(motion.div)`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
`;

const CARD_VARIANTS = {
  hidden: { opacity: 0, scale: 0.9, zIndex: 1 },
  // Later cards start slightly after earlier ones, up to a limit so long lists stay quick
  shown: (index) => ({
    opacity: 1,
    scale: 1,
    zIndex: 1,
    transition: {
      duration: 0.35,
      ease: "easeOut",
      delay: 0.08 + Math.min(index, 8) * 0.03,
    },
  }),
  removed: {
    opacity: 0,
    scale: 0.9,
    zIndex: 0,
    pointerEvents: "none",
    transition: { duration: 0.2, ease: "easeIn", zIndex: { duration: 0 } },
  },
};

// Each "value" must match the "category" field in constants.js
const FILTERS = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI" },
  { value: "web-app", label: "Web Applications" },
  { value: "ml", label: "Machine Learning" },
  { value: "python", label: "Python Applications" },
  { value: "java", label: "Java Applications" },
];

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const isPhone = useMediaQuery(PHONE, { noSsr: true });
  const initialCount = isPhone ? INITIAL_COUNT_PHONE : INITIAL_COUNT;

  const matchingProjects =
    toggle === "all"
      ? projects
      : projects.filter((item) => item.category === toggle);
  const visibleProjects = expanded
    ? matchingProjects
    : matchingProjects.slice(0, initialCount);
  const hasMore = visibleProjects.length < matchingProjects.length;

  // Every filter starts collapsed again
  const selectFilter = (value) => {
    if (value === toggle) return;
    setToggle(value);
    setExpanded(false);
  };

  return (
    <Container id="Projects">
      <Wrapper>
        <Title>Projects</Title>
        <Desc style={{ marginBottom: "40px" }}>My Personal Projects</Desc>

        <ToggleButtonGroup>
          {FILTERS.map((filter) => (
            <ToggleButton
              key={filter.value}
              $active={toggle === filter.value}
              aria-pressed={toggle === filter.value}
              type="button"
              onClick={() => selectFilter(filter.value)}
            >
              {toggle === filter.value && (
                <ActivePill
                  layoutId="active-filter"
                  initial={false}
                  style={{ borderRadius: 20 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", duration: 0.5, bounce: 0.15 }
                  }
                />
              )}
              <ToggleLabel>{filter.label}</ToggleLabel>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <SmoothHeight>
          <CardContainer>
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <CardSlot
                  key={project.id}
                  layout={reduceMotion ? false : "position"}
                  custom={index % initialCount}
                  variants={reduceMotion ? undefined : CARD_VARIANTS}
                  initial="hidden"
                  animate="shown"
                  exit="removed"
                  transition={{
                    layout: { type: "spring", duration: 0.55, bounce: 0.12 },
                  }}
                >
                  <ProjectCard
                    project={project}
                    openModal={openModal}
                    setOpenModal={setOpenModal}
                  />
                </CardSlot>
              ))}
            </AnimatePresence>
          </CardContainer>
          <LoadMore show={hasMore} onClick={() => setExpanded(true)} />
        </SmoothHeight>
      </Wrapper>
    </Container>
  );
};

export default Projects;