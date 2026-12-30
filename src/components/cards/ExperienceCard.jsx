import React from "react";
import TimelineItem from "./TimelineItem";

const ExperienceCard = ({ experience, motionProps }) => (
  <TimelineItem
    img={experience.img}
    title={experience.role}
    subtitle={experience.company}
    date={experience.date}
    desc={experience.desc}
    tags={experience.skills}
    motionProps={motionProps}
  />
);

export default ExperienceCard;
