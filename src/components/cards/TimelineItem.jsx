import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

// Shared by the Experience and Education sections
export const Timeline = styled.div`
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
`;

const Card = styled.div`
  min-width: 0;
  padding: 22px 24px;
  border-radius: 20px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.primary + "1A"};
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const Dot = styled.div`
  position: relative;
  z-index: 1;
  width: 14px;
  height: 14px;
  margin-top: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.bg};
  border: 3px solid ${({ theme }) => theme.primary};
  transition: background 0.3s ease;
  @media (max-width: 768px) {
    margin-top: 30px;
  }
`;

const Row = styled(motion.div)`
  position: relative;
  display: grid;
  grid-template-columns: 150px 14px minmax(0, 1fr);
  column-gap: 24px;
  align-items: start;
  padding-bottom: 24px;

  /* The line, centred on the dot: 150px date + 24px gap + half of the 14px dot */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 180px;
    width: 2px;
    background: ${({ theme }) => theme.primary + "33"};
  }
  /* Start and end the line at the first and last dots */
  &:first-child::before {
    top: 47px;
  }
  &:last-child::before {
    bottom: auto;
    height: 47px;
  }
  &:only-child::before {
    display: none;
  }
  &:last-child {
    padding-bottom: 0;
  }

  @media (hover: hover) {
    &:hover ${Card} {
      transform: translateY(-3px);
      border-color: ${({ theme }) => theme.primary + "66"};
      box-shadow: 0 14px 32px rgba(48, 75, 142, 0.14);
    }
    &:hover ${Dot} {
      background: ${({ theme }) => theme.primary};
    }
  }

  @media (max-width: 768px) {
    grid-template-columns: 14px minmax(0, 1fr);
    column-gap: 12px;
    padding-bottom: 16px;
    &::before {
      left: 6px;
    }
    &:first-child::before {
      top: 37px;
    }
    &:last-child::before {
      height: 37px;
    }
  }
`;

const SideDate = styled.div`
  margin-top: 37px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  text-align: right;
  color: ${({ theme }) => theme.primary};
  @media (max-width: 768px) {
    display: none;
  }
`;

// Lets a date range wrap only between its two dates, never inside one
const NoWrap = styled.span`
  display: inline-block;
  white-space: nowrap;
`;

const CardDate = styled.div`
  display: none;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    display: block;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  @media (max-width: 768px) {
    flex-wrap: wrap;
    align-items: flex-start;
    row-gap: 10px;
  }
`;

const Logo = styled.img`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  object-fit: contain;
  border-radius: 12px;
  background: ${({ theme }) => theme.white};
  border: 1px solid ${({ theme }) => theme.primary + "1A"};
`;

const Heading = styled.div`
  flex: 1;
  min-width: 0;
  /* Fills the rest of the first line (48px logo + 14px gap), pushing the badge below */
  @media (max-width: 768px) {
    flex: 1 1 calc(100% - 62px);
  }
`;

const Title = styled.div`
  font-size: 18px;
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.primary};
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const Subtitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const Description = styled.div`
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
`;

const Tag = styled.div`
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 500;
  padding: 2px 9px;
  border-radius: 999px;
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary + "33"};
`;

// motionProps go to the row itself, which must stay a direct child of Timeline for its line to draw
const TimelineItem = ({
  img,
  title,
  subtitle,
  date,
  badge,
  desc,
  tags,
  motionProps,
}) => {
  const [start, end] = (date ?? "").split(" - ");
  const dateRange = (
    <>
      <NoWrap>{end ? `${start} -` : start}</NoWrap>
      {end && <> <NoWrap>{end}</NoWrap></>}
    </>
  );

  return (
    <Row {...motionProps}>
      <SideDate>{dateRange}</SideDate>
      <Dot />
      <Card>
        <Header>
          <Logo src={img} alt="" />
          <Heading>
            <Title>{title}</Title>
            <Subtitle>{subtitle}</Subtitle>
            <CardDate>{dateRange}</CardDate>
          </Heading>
          {badge && <Tag>{badge}</Tag>}
        </Header>
        {desc && <Description>{desc}</Description>}
        {tags?.length > 0 && (
          <Tags>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </Tags>
        )}
      </Card>
    </Row>
  );
};

export default TimelineItem;
