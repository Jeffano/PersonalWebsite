import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { FiCloud, FiDatabase, FiLayout, FiServer, FiTool, FiZap } from "react-icons/fi";
import { Bio, skills } from "../../data/constants";
import Portrait from "../../images/Jeffano.jpg";
import { useOS } from "../os/OSContext";
import {
  Empty,
  Main,
  NARROW,
  Scroll,
  SearchField,
  Sidebar,
  SidebarItem,
  Split,
  Toolbar,
} from "./ui";

// Keyed by group title in constants.js; unknown groups fall back to a wrench
const BADGES = {
  "AI & Machine Learning": { Icon: FiZap, color: "#8A63D2" },
  "Data Engineering": { Icon: FiDatabase, color: "#D9574A" },
  Backend: { Icon: FiServer, color: "#3C9A6B" },
  Frontend: { Icon: FiLayout, color: "#4688BD" },
  "Cloud & DevOps": { Icon: FiCloud, color: "#D98232" },
};
const badgeFor = (title) => BADGES[title] || { Icon: FiTool, color: "#6E7C9E" };

const Badge = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 26%;
  background: ${({ $color }) => $color};
  && svg {
    width: 58%;
    height: 58%;
    color: #fff;
  }
`;

const Profile = styled(SidebarItem)`
  margin: 10px 0;
  img {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 50%;
  }
  small {
    display: block;
  }
  ${NARROW} {
    display: none;
  }
`;

const SidebarSearch = styled(SearchField)`
  flex-shrink: 0;
  ${NARROW} {
    width: 110px;
  }
`;

const Pane = styled.div`
  padding: 18px 20px 28px;
  ${NARROW} {
    padding: 14px;
  }
`;

const Banner = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
  padding: 16px;
  border-radius: 14px;
  background: ${({ theme }) => theme.hover};
  h2 {
    font-size: 19px;
    letter-spacing: -0.01em;
  }
  p {
    margin-top: 2px;
    font-size: 13px;
    color: ${({ theme }) => theme.text2};
  }
`;

const List = styled.ul`
  overflow: hidden;
  list-style: none;
  border-radius: 14px;
  background: ${({ theme }) => theme.hover};
  li {
    position: relative;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 9px 14px;
    font-weight: 500;
  }
  li + li::before {
    content: "";
    position: absolute;
    top: 0;
    left: 61px;
    right: 14px;
    border-top: 1px solid ${({ theme }) => theme.line};
  }
  small {
    margin-left: auto;
    font-weight: 400;
    text-align: right;
    color: ${({ theme }) => theme.text2};
  }
`;

/* Always light: several logos are dark and would vanish in dark mode */
const LogoTile = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(23, 35, 63, 0.1);
  img {
    width: 23px;
    height: 23px;
    object-fit: contain;
  }
`;

const Skills = ({ payload }) => {
  const { open } = useOS();
  const [title, setTitle] = useState(payload?.group || skills[0].title);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!payload) return;
    setTitle(payload.group);
    setQuery("");
  }, [payload]);

  const q = query.trim().toLowerCase();
  const group = skills.find((g) => g.title === title);
  const rows = q
    ? skills.flatMap((g) =>
        g.skills
          .filter((s) => s.name.toLowerCase().includes(q))
          .map((s) => ({ ...s, group: g.title }))
      )
    : group.skills;
  const { Icon, color } = badgeFor(title);

  return (
    <Split>
      <Sidebar data-drag $width={236}>
        <SidebarSearch
          $width="100%"
          placeholder="Search"
          aria-label="Search skills"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Profile type="button" onClick={() => open("about")}>
          <img src={Portrait} alt="" />
          <span>
            <b>{Bio.name}</b>
            <small>{Bio.roles[0]}</small>
          </span>
        </Profile>
        {skills.map((g) => {
          const badge = badgeFor(g.title);
          const active = !q && g.title === title;
          return (
            <SidebarItem
              key={g.title}
              type="button"
              $active={active}
              aria-current={active || undefined}
              onClick={() => {
                setTitle(g.title);
                setQuery("");
              }}
            >
              <Badge $size={22} $color={badge.color}>
                <badge.Icon />
              </Badge>
              {g.title}
            </SidebarItem>
          );
        })}
      </Sidebar>
      <Main>
        <Toolbar data-drag>
          <h1>{q ? "Search Results" : title}</h1>
        </Toolbar>
        <Scroll key={q ? "search" : title}>
          <Pane>
            {!q && (
              <Banner>
                <Badge $size={48} $color={color}>
                  <Icon />
                </Badge>
                <div>
                  <h2>{title}</h2>
                  <p>{group.skills.length} skills</p>
                </div>
              </Banner>
            )}
            {rows.length ? (
              <List>
                {rows.map((skill) => (
                  <li key={`${skill.group}-${skill.name}`}>
                    <LogoTile>
                      <img src={skill.image} alt="" />
                    </LogoTile>
                    {skill.name}
                    {skill.group && <small>{skill.group}</small>}
                  </li>
                ))}
              </List>
            ) : (
              <Empty>No skills match “{query}”</Empty>
            )}
          </Pane>
        </Scroll>
      </Main>
    </Split>
  );
};

export default Skills;
