import React, { useState } from "react";
import styled from "styled-components";
import { projects } from "../../data/constants";
import ProjectCard from "../cards/ProjectCard";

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
  max-width: 1100px;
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
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  border: 1.5px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.primary};
  font-size: 16px;
  border-radius: 12px;
  overflow: hidden;
  font-weight: 500;
  margin: 22px 0;
  /* On phones, show the filters as separate wrapping chips instead of one segmented bar */
  @media (max-width: 768px) {
    border: none;
    gap: 8px;
    font-size: 13px;
    margin: 12px 0;
  }
`;

const ToggleButton = styled.button`
  padding: 8px 18px;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  &:hover {
    background: ${({ theme }) => theme.primary + 20};
  }
  ${({ $active, theme }) =>
    $active &&
    `
    &, &:hover {
      background: ${theme.primary};
      color: ${theme.bg};
    }
  `}
  @media (max-width: 768px) {
    padding: 8px 14px;
    border-radius: 999px;
    border: 1.5px solid ${({ theme }) => theme.primary + 60};
    ${({ $active, theme }) => $active && `border-color: ${theme.primary};`}
  }
`;

const Divider = styled.div`
  width: 1.5px;
  background: ${({ theme }) => theme.primary};
  @media (max-width: 768px) {
    display: none;
  }
`;

const CardContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: stretch; /* cards in a row share the tallest one's height */
  gap: 28px;
  flex-wrap: wrap;
`;

// Each "value" must match the "category" field in constants.js
const FILTERS = [
  { value: "all", label: "ALL" },
  { value: "ai", label: "AI" },
  { value: "web-app", label: "WEB APPLICATIONS" },
  { value: "ml", label: "MACHINE LEARNING" },
  { value: "python", label: "PYTHON APPLICATIONS" },
  { value: "java", label: "JAVA APPLICATIONS" },
];

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState("all");

  const visibleProjects =
    toggle === "all"
      ? projects
      : projects.filter((item) => item.category === toggle);

  return (
    <Container id="Projects">
      <Wrapper>
        <Title>Projects</Title>
        <Desc style={{ marginBottom: "40px" }}>My Personal Projects</Desc>

        <ToggleButtonGroup>
          {FILTERS.map((filter, index) => (
            <React.Fragment key={filter.value}>
              {index > 0 && <Divider />}
              <ToggleButton
                $active={toggle === filter.value}
                type="button"
                onClick={() => setToggle(filter.value)}
              >
                {filter.label}
              </ToggleButton>
            </React.Fragment>
          ))}
        </ToggleButtonGroup>

        <CardContainer>
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              openModal={openModal}
              setOpenModal={setOpenModal}
            />
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;