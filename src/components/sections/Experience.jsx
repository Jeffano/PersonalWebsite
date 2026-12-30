import React, { useState } from "react";
import styled from "styled-components";
import { useReducedMotion } from "framer-motion";
import { experiences } from "../../data/constants";
import { Timeline } from "../cards/TimelineItem";
import ExperienceCard from "../cards/ExperienceCard";
import { LoadMore, SmoothHeight } from "../LoadMore";

// The most recent experiences, shown before "Load more" is pressed
const INITIAL_COUNT = 2;

// Fades each newly loaded experience in, slightly after the one above it
const revealProps = (index) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: "easeOut", delay: 0.08 + index * 0.05 },
});

const Container = styled.div`
margin-top: 100px;
display: flex;
flex-direction: column;
justify-content: center;
padding: 0 16px;
position: relative;
z-index: 1;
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

const Experience = () => {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const visibleExperiences = expanded
    ? experiences
    : experiences.slice(0, INITIAL_COUNT);

  return (
    <Container id="Experience">
      <Wrapper>
        <Title>Experience</Title>
        <Desc
          style={{
            marginBottom: "40px",
          }}
        >
          My work experience over the years
        </Desc>

        <SmoothHeight>
          <Timeline>
            {visibleExperiences.map((experience, index) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                motionProps={
                  index >= INITIAL_COUNT && !reduceMotion
                    ? revealProps(index - INITIAL_COUNT)
                    : undefined
                }
              />
            ))}
          </Timeline>
          <LoadMore
            show={visibleExperiences.length < experiences.length}
            onClick={() => setExpanded(true)}
          />
        </SmoothHeight>
      </Wrapper>
    </Container>
  );
};

export default Experience;
