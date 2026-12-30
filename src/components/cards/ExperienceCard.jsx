import React from "react";
import TimelineItem from "./TimelineItem";

const ExperienceCard = ({ experience }) => (
  <TimelineItem
    img={experience.img}
    title={experience.role}
    subtitle={experience.company}
    date={experience.date}
    desc={experience.desc}
    tags={experience.skills}
  />
);

export default ExperienceCard;
