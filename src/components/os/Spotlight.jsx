import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import { experiences, projects, skills } from "../../data/constants";
import { APPS } from "./apps";
import AppIcon from "./AppIcon";
import { useOS } from "./OSContext";

const Backdrop = styled(motion.div)`
  position: absolute;
  z-index: 2000;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: min(18vh, 170px) 16px 0;
`;

const Panel = styled.div`
  width: 100%;
  max-width: 600px;
  overflow: hidden;
  border-radius: 20px;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) => theme.popover};
  box-shadow: ${({ theme }) => theme.shadow};
  -webkit-backdrop-filter: blur(30px) saturate(170%);
  backdrop-filter: blur(30px) saturate(170%);
`;

const Field = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 20px;
  svg {
    flex-shrink: 0;
    width: 21px;
    height: 21px;
    color: ${({ theme }) => theme.text2};
  }
  input {
    width: 100%;
    height: 58px;
    font-size: 21px;
    border: 0;
    outline: 0;
    background: none;
  }
  input::placeholder {
    color: ${({ theme }) => theme.text2};
  }
`;

const Results = styled.div`
  max-height: min(400px, 50vh);
  overflow-y: auto;
  padding: 6px;
  border-top: 1px solid ${({ theme }) => theme.line};
`;

const Result = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 7px 12px;
  border-radius: 11px;
  text-align: left;
  color: ${({ theme, $selected }) => ($selected ? theme.accentText : "inherit")};
  background: ${({ theme, $selected }) => ($selected ? theme.accent : "transparent")};
  > span:first-child {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
  }
  small {
    display: block;
    font-size: 12px;
    opacity: 0.75;
  }
`;

const Empty = styled.p`
  padding: 16px;
  text-align: center;
  color: ${({ theme }) => theme.text2};
`;

// Everything searchable: where it opens, what to show, and the text to match
const INDEX = [
  ...APPS.map(({ id, name }) => ({ app: id, title: name, detail: "Application" })),
  ...projects.map((p) => ({
    app: "projects",
    title: p.title,
    detail: `Project · ${p.date}`,
    keywords: p.tags,
    payload: { projectId: p.id },
  })),
  ...experiences.map((e) => ({
    app: "experience",
    title: `${e.role}, ${e.company}`,
    detail: `Experience · ${e.date}`,
    keywords: e.skills,
    payload: { experienceId: e.id },
  })),
  ...skills.flatMap((group) =>
    group.skills.map((s) => ({
      app: "skills",
      title: s.name,
      detail: `Skill · ${group.title}`,
      payload: { group: group.title },
    }))
  ),
];

const search = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return INDEX.slice(0, APPS.length);
  const score = ({ title, keywords = [] }) => {
    const name = title.toLowerCase();
    if (name.startsWith(q)) return 3;
    if (name.includes(q)) return 2;
    return keywords.some((word) => word.toLowerCase().includes(q)) ? 1 : 0;
  };
  return INDEX.map((entry) => ({ entry, rank: score(entry) }))
    .filter(({ rank }) => rank)
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 12)
    .map(({ entry }) => entry);
};

const Spotlight = () => {
  const { open, setSpotlight } = useOS();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const list = useRef(null);
  const results = useMemo(() => search(query), [query]);

  useEffect(() => {
    list.current?.children[selected]?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const launch = (entry) => {
    setSpotlight(false);
    open(entry.app, entry.payload && { ...entry.payload });
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") setSpotlight(false);
    if (event.key === "Enter" && results[selected]) {
      event.preventDefault();
      launch(results[selected]);
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && results.length) {
      event.preventDefault();
      setSelected((selected + step + results.length) % results.length);
    }
  };

  return (
    <Backdrop
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.13 }}
      onPointerDown={(e) => e.target === e.currentTarget && setSpotlight(false)}
      onKeyDown={onKeyDown}
    >
      <Panel role="dialog" aria-modal="true" aria-label="Search">
        <Field>
          <FiSearch />
          <input
            autoFocus
            aria-label="Search projects, skills and experience"
            placeholder="Search projects, skills, experience"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
          />
        </Field>
        <Results ref={list}>
          {results.map((entry, i) => (
            <Result
              key={`${entry.app}-${entry.title}-${entry.detail}`}
              type="button"
              $selected={i === selected}
              onPointerMove={() => setSelected(i)}
              onClick={() => launch(entry)}
            >
              <span>
                <AppIcon id={entry.app} />
              </span>
              <span>
                {entry.title}
                <small>{entry.detail}</small>
              </span>
            </Result>
          ))}
          {!results.length && <Empty>No results for “{query}”</Empty>}
        </Results>
      </Panel>
    </Backdrop>
  );
};

export default Spotlight;
