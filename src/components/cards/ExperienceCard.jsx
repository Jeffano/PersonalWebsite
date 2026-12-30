import React from "react";
import styled from "styled-components";
import { VerticalTimelineElement } from "react-vertical-timeline-component";

const Top = styled.div`
  width: 100%;
  display: flex;
  max-width: 100%;
  gap: 12px;
  padding: 16px 24px;
  background: ${({ theme }) => theme.primary};
  border-radius: 10px 10px 0 0;

  @media only screen and (max-width: 768px) {
    padding: 12px 16px;
  }
`;
const Image = styled.img`
  height: 50px;
  background: ${({ theme }) => theme.white}; /* keeps transparent logos readable on navy */
  border-radius: 10px;
  margin-top: 4px;

  @media only screen and (max-width: 768px) {
    height: 40px;
  }
`;
const Body = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const Role = styled.div`
  font-size: 18px;
  font-weight: 600px;
  color: ${({ theme }) => theme.bg};

  @media only screen and (max-width: 768px) {
    font-size: 14px;
  }
`;
const Company = styled.div`
  font-size: 14px;
  font-weight: 500px;
  color: ${({ theme }) => theme.bg};

  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;
const Date = styled.div`
  font-size: 12px;
  font-weight: 400px;
  color: ${({ theme }) => theme.bg + "CC"};

  @media only screen and (max-width: 768px) {
    font-size: 10px;
  }
`;
const Grade = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary + 99};
  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Description = styled.div`
  width: 100%;
  padding: 0 24px 14px;
  font-size: 15px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 10px;
  @media only screen and (max-width: 768px) {
    padding: 0 16px 8px;
    font-size: 12px;
  }
`;
const Span = styled.div`
  display: -webkit-box;
  max-width: 100%;
`;
const Skills = styled.div`
  width: 100%;
  display: flex;
  gap: 12px;
  margin-top: -10px;
`;

const Skill = styled.div`
  font-size: 15px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const ItemWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const CustomVerticalTimelineElement = styled(VerticalTimelineElement)`
  .vertical-timeline-element-date {
    color: #304B8E; /* Date text color */
  }

  /* Below 1170px the timeline moves the date inside the card, which has no padding of its own */
  @media only screen and (max-width: 1169px) {
    && .vertical-timeline-element-date {
      padding: 0 24px 16px;
    }
  }
  @media only screen and (max-width: 768px) {
    && .vertical-timeline-element-date {
      padding: 0 16px 12px;
    }
  }
`;

const ExperienceCard = ({ experience }) => {
  return (
    <CustomVerticalTimelineElement
      icon={
        <img
          width="100%"
          height="100%"
          alt={experience.school}
          style={{ borderRadius: "50%", objectFit: "cover" }}
          src={experience.img}
        />
      }
      contentStyle={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: 0,
        background: "#FBFAF3", // matches lightTheme.card
        boxShadow: "rgba(48, 75, 142, 0.1) 0px 4px 24px",
        // backdropFilter: "blur(3px) saturate(106%)",
        borderRadius: "10px",
      }}
      iconStyle={{ background: "#FFFFFF", boxShadow: "0 0 0 4px #304B8E" }}
      contentArrowStyle={{
        borderRight: "7px solid #304B8E",
      }}
      date={experience.date}
      
    >
      <Top>
        <Image src={experience.img} />
        <Body>
          <Role>{experience.role}</Role>
          <Company>{experience.company}</Company>
          <Date>{experience.date}</Date>
        </Body>
      </Top>
      <Description>
        {experience?.desc && <Span>{experience?.desc}</Span>}
        {experience?.skills && (
          <>
            <br />
            <Skills>
              <b>Skills:</b>
              <ItemWrapper>
                {experience?.skills?.map((skill, index) => (
                  <Skill>• {skill}</Skill>
                ))}
              </ItemWrapper>
            </Skills>
          </>
        )}
      </Description>
    </CustomVerticalTimelineElement>
  );
};

export default ExperienceCard;
