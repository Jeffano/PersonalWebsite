import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { experiences } from "../../data/constants";
import { IconButton, Main, NARROW, Spacer, Tags, Toolbar } from "./ui";

const COLORS = ["#304B8E", "#4688BD", "#3C9A6B", "#D98232", "#8A63D2", "#D9574A", "#2C8C99", "#B0578D"];
const LIST_WIDTH = 250;

const now = new Date();

// "June 2025" -> 2025.42. An end month counts in full, hence `extra`.
const toYear = (text, extra = 0) => {
  if (text === "Present") return now.getFullYear() + (now.getMonth() + 1) / 12;
  const date = new Date(`${text.replace(" ", " 1, ")}`);
  return date.getFullYear() + (date.getMonth() + extra) / 12;
};

const jobs = experiences.map((job, i) => {
  const [start, end = start] = job.date.split(" - ");
  return {
    ...job,
    start: toYear(start),
    end: toYear(end, 1),
    color: COLORS[(experiences.length - 1 - i) % COLORS.length],
  };
});

const FIRST = Math.floor(Math.min(...jobs.map((job) => job.start)));
const LAST = Math.ceil(Math.max(...jobs.map((job) => job.end)));
const YEARS = Array.from({ length: LAST - FIRST }, (_, i) => FIRST + i);
const percent = (years) => `${(years / YEARS.length) * 100}%`;

const Page = styled(Main)`
  height: 100%;
`;

const Calendar = styled.div`
  position: relative;
  flex-shrink: 0;
  padding: 0 14px 8px 0;
  border-bottom: 1px solid ${({ theme }) => theme.line};
  background: ${({ theme }) => theme.hover};
  ${NARROW} {
    max-height: 42%;
    padding: 6px;
    overflow-y: auto;
  }
`;

const Head = styled.div`
  display: flex;
  height: 30px;
  margin-left: ${LIST_WIDTH}px;
  span {
    flex: 1;
    padding: 8px 0 0 6px;
    font-size: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.text2};
  }
  ${NARROW} {
    display: none;
  }
`;

const YearLines = styled.div`
  position: absolute;
  inset: 0 14px 0 ${LIST_WIDTH}px;
  display: flex;
  pointer-events: none;
  span {
    flex: 1;
    border-left: 1px solid ${({ theme }) => theme.line};
  }
  ${NARROW} {
    display: none;
  }
`;

const JobRow = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 36px;
  text-align: left;
  border-radius: 0 9px 9px 0;
  background: ${({ theme, $active }) => ($active ? theme.accentSoft : "transparent")};
  &:hover {
    background: ${({ theme, $active }) => ($active ? theme.accentSoft : theme.hover)};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: -2px;
  }
  ${NARROW} {
    height: 42px;
    border-radius: 9px;
  }
`;

const JobName = styled.span`
  flex: 0 0 ${LIST_WIDTH}px;
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 0 10px 0 14px;
  > span {
    min-width: 0;
  }
  b,
  small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.25;
  }
  b {
    font-size: 13px;
    font-weight: 600;
  }
  small {
    font-size: 11.5px;
    color: ${({ theme }) => theme.text2};
  }
  ${NARROW} {
    flex: 1;
  }
`;

const Logo = styled.img`
  flex-shrink: 0;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  object-fit: contain;
  border-radius: 22%;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(23, 35, 63, 0.1);
`;

const Track = styled.span`
  position: relative;
  flex: 1;
  height: 100%;
  ${NARROW} {
    display: none;
  }
`;

const Bar = styled.span`
  position: absolute;
  top: 8px;
  bottom: 8px;
  min-width: 8px;
  border-radius: 6px;
  background: ${({ $color }) => $color};
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};
  box-shadow: ${({ $active, theme }) => ($active ? `0 0 0 2px ${theme.window}, 0 0 0 4px ${theme.accent}` : "none")};
`;

const Details = styled.article`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 22px 26px 30px;
  header {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  h2 {
    font-size: 21px;
    letter-spacing: -0.015em;
  }
  header p {
    margin-top: 2px;
    color: ${({ theme }) => theme.text2};
  }
  > p {
    max-width: 82ch;
    margin: 16px 0;
    line-height: 1.65;
  }
  ${NARROW} {
    padding: 16px;
  }
`;

const Experience = ({ payload }) => {
  const [selectedId, setSelectedId] = useState(payload?.experienceId || jobs[0].id);
  const details = useRef(null);
  const index = jobs.findIndex((job) => job.id === selectedId);
  const job = jobs[index];

  useEffect(() => {
    if (payload) setSelectedId(payload.experienceId);
  }, [payload]);

  useEffect(() => {
    details.current.scrollTop = 0;
  }, [selectedId]);

  return (
    <Page>
      <Toolbar data-drag $lights>
        <h1>
          Experience, {FIRST} to {jobs[0].date.endsWith("Present") ? "now" : LAST}
        </h1>
        <Spacer />
        <IconButton type="button" aria-label="Newer role" disabled={!index} onClick={() => setSelectedId(jobs[index - 1].id)}>
          <FiChevronUp />
        </IconButton>
        <IconButton type="button" aria-label="Older role" disabled={index === jobs.length - 1} onClick={() => setSelectedId(jobs[index + 1].id)}>
          <FiChevronDown />
        </IconButton>
      </Toolbar>
      <Calendar>
        <YearLines>
          {YEARS.map((year) => (
            <span key={year} />
          ))}
        </YearLines>
        <Head aria-hidden="true">
          {YEARS.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </Head>
        {jobs.map((item) => {
          const active = item.id === selectedId;
          return (
            <JobRow key={item.id} type="button" $active={active} aria-pressed={active} onClick={() => setSelectedId(item.id)}>
              <JobName>
                <Logo src={item.img} alt="" $size={26} />
                <span>
                  <b>{item.role}</b>
                  <small>{item.company}</small>
                </span>
              </JobName>
              <Track>
                <Bar
                  $color={item.color}
                  $active={active}
                  title={item.date}
                  style={{ left: percent(item.start - FIRST), width: percent(item.end - item.start) }}
                />
              </Track>
            </JobRow>
          );
        })}
      </Calendar>
      <Details ref={details}>
        <header>
          <Logo src={job.img} alt="" $size={52} />
          <div>
            <h2>{job.role}</h2>
            <p>
              {job.company} · {job.date}
            </p>
          </div>
        </header>
        <p>{job.desc}</p>
        <Tags>
          {job.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </Tags>
      </Details>
    </Page>
  );
};

export default Experience;
