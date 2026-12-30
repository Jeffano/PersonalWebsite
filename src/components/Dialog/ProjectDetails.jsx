import {
  ArrowOutwardRounded,
  CloseRounded,
  GitHub,
  PlayArrowRounded,
} from "@mui/icons-material";
import { Modal } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import React from "react";
import styled from "styled-components";
import { glass } from "../../utils/glass";

// The exit animations only play because App.js wraps this component in <AnimatePresence>
const BACKDROP_MOTION = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
};

const PANEL_MOTION = {
  initial: { opacity: 0, scale: 0.94, y: 32 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", duration: 0.5, bounce: 0.15 },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: 32,
    transition: { duration: 0.28, ease: [0.4, 0, 0.7, 0.2] },
  },
};

const Backdrop = styled(motion.div)`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  outline: none;
  background-color: ${({ theme }) => theme.text_primary + "59"};
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  @media (max-width: 600px) {
    padding: 12px;
  }
`;

const Panel = styled(motion.div)`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  max-height: 100%;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid ${({ theme }) => theme.primary + "1A"};
  background-color: ${({ theme }) => theme.card};
  box-shadow: 0 24px 64px ${({ theme }) => theme.text_primary + "33"};
`;

// Scrolls on its own so the close button and links stay in view
const Body = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 12px;
`;

const CloseButton = styled.button`
  ${glass}
  position: absolute;
  top: 22px;
  right: 22px;
  z-index: 1;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  color: ${({ theme }) => theme.primary};
  transition: background 0.2s ease, color 0.2s ease;
  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.primary};
      color: ${({ theme }) => theme.bg};
    }
  }
`;

const Image = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: top;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.white};
`;

const Content = styled.div`
  padding: 22px 16px 12px;
  @media (max-width: 600px) {
    padding: 18px 8px 8px;
  }
`;

const DateText = styled.div`
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.text_secondary};
`;

const Title = styled.h2`
  margin-top: 4px;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.primary};
  @media (max-width: 600px) {
    font-size: 21px;
  }
`;

const Desc = styled.p`
  margin-top: 12px;
  font-size: 15px;
  line-height: 1.7;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 18px;
`;

const Tag = styled.div`
  padding: 3px 11px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 999px;
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary + "33"};
`;

const Actions = styled.div`
  flex-shrink: 0;
  display: flex;
  gap: 10px;
  padding: 16px 28px;
  border-top: 1px solid ${({ theme }) => theme.primary + "1A"};
  @media (max-width: 600px) {
    padding: 12px;
  }
`;

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 22px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.primary};
  color: ${({ theme, $outlined }) => ($outlined ? theme.primary : theme.bg)};
  background: ${({ theme, $outlined }) =>
    $outlined ? "transparent" : theme.primary};
  transition: background 0.2s ease, color 0.2s ease;
  svg {
    font-size: 18px;
  }
  @media (hover: hover) {
    &:hover {
      color: ${({ theme, $outlined }) =>
        $outlined ? theme.bg : theme.primary};
      background: ${({ theme, $outlined }) =>
        $outlined ? theme.primary : "transparent"};
    }
  }
  @media (max-width: 600px) {
    flex: 1;
    padding: 0 12px;
  }
`;

const isVideo = (url) => /youtu\.?be/.test(url);

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const reduceMotion = useReducedMotion();
  const project = openModal.project;
  const close = () => setOpenModal({ state: false, project: null });

  return (
    <Modal open onClose={close} hideBackdrop>
      <Backdrop
        {...BACKDROP_MOTION}
        // Close when the dimmed area (not the panel itself) is clicked
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <Panel
          {...(reduceMotion ? {} : PANEL_MOTION)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
        >
          <CloseButton type="button" onClick={close} aria-label="Close">
            <CloseRounded fontSize="small" />
          </CloseButton>
          <Body>
            <Image src={project.image} alt={project.title} />
            <Content>
              <DateText>{project.date}</DateText>
              <Title id="project-title">{project.title}</Title>
              <Desc>{project.description}</Desc>
              <Tags>
                {project.tags?.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </Tags>
            </Content>
          </Body>
          {(project.github || project.webapp) && (
            <Actions>
              {project.webapp && (
                <Button
                  href={project.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {isVideo(project.webapp) ? "Watch Demo" : "View Live App"}
                  {isVideo(project.webapp) ? (
                    <PlayArrowRounded />
                  ) : (
                    <ArrowOutwardRounded />
                  )}
                </Button>
              )}
              {project.github && (
                <Button
                  $outlined
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Code
                  <GitHub />
                </Button>
              )}
            </Actions>
          )}
        </Panel>
      </Backdrop>
    </Modal>
  );
};

export default ProjectDetails;
