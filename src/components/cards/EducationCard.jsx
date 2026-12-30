import React from "react";
import TimelineItem from "./TimelineItem";

const EducationCard = ({ education }) => (
  <TimelineItem
    img={education.img}
    title={education.school}
    subtitle={education.degree}
    date={education.date}
    badge={education.grade && `Grade: ${education.grade}`}
    desc={education.desc}
  />
);

export default EducationCard;
