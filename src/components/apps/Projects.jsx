import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { FaGithub } from "react-icons/fa";
import {
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiCoffee,
  FiCpu,
  FiExternalLink,
  FiFolder,
  FiGlobe,
  FiGrid,
  FiList,
  FiPlay,
  FiServer,
  FiStar,
  FiTrendingUp,
} from "react-icons/fi";
import { projects } from "../../data/constants";
import {
  Button,
  Empty,
  IconButton,
  Main,
  NARROW,
  Scroll,
  SearchField,
  Sidebar,
  SidebarItem,
  SidebarTitle,
  Spacer,
  Split,
  Tags,
  Toolbar,
} from "./ui";

// `value` matches a project's `category` in constants.js
const FOLDERS = [
  { value: "all", label: "All Projects", Icon: FiFolder },
  { value: "ai", label: "AI", Icon: FiStar },
  { value: "web-app", label: "Web Apps", Icon: FiGlobe },
  { value: "ml", label: "Machine Learning", Icon: FiTrendingUp },
  { value: "python", label: "Python", Icon: FiCode },
  { value: "java", label: "Java", Icon: FiCoffee },
  { value: "systems", label: "Systems", Icon: FiServer },
  { value: "embedded", label: "Embedded", Icon: FiCpu },
  { value: "game", label: "Games", Icon: FiPlay },
];

const inFolder = (folder) =>
  projects.filter((p) => folder === "all" || p.category === folder);

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(158px, 1fr));
  gap: 10px;
  padding: 16px;
  ${NARROW} {
    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
    padding: 10px;
  }
`;

const File = styled.button`
  /* Buttons center their content, which would misalign thumbnails across a row */
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  img {
    display: block;
    width: 100%;
    flex-shrink: 0;
    aspect-ratio: 16 / 11;
    margin-bottom: 9px;
    object-fit: cover;
    border-radius: 8px;
    background: ${({ theme }) => theme.card};
    box-shadow: 0 2px 8px rgba(16, 28, 66, 0.2);
  }
  small {
    display: block;
    margin-top: 2px;
    font-size: 11.5px;
    font-weight: 400;
    color: ${({ theme }) => theme.text2};
  }
  &:hover {
    background: ${({ theme }) => theme.accentSoft};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
  }
`;

const Rows = styled.div`
  padding: 8px;
`;

const Row = styled.button`
  display: grid;
  grid-template-columns: 40px minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 8px;
  text-align: left;
  &:nth-child(odd) {
    background: ${({ theme }) => theme.hover};
  }
  &:hover {
    background: ${({ theme }) => theme.accentSoft};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
  }
  img {
    width: 40px;
    height: 28px;
    object-fit: cover;
    border-radius: 4px;
  }
  small {
    font-size: 12.5px;
    color: ${({ theme }) => theme.text2};
  }
`;

const Preview = styled.article`
  max-width: 760px;
  margin: 0 auto;
  padding: 24px 28px 36px;
  > img {
    display: block;
    width: 100%;
    max-height: 340px;
    object-fit: contain;
    border-radius: 12px;
    background: ${({ theme }) => theme.field};
  }
  h2 {
    margin-top: 22px;
    font-size: 26px;
    letter-spacing: -0.02em;
  }
  time {
    display: block;
    margin-top: 3px;
    color: ${({ theme }) => theme.text2};
  }
  > p {
    margin: 16px 0;
    line-height: 1.65;
  }
  ${NARROW} {
    padding: 14px 16px 28px;
  }
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
`;

const Status = styled.footer`
  flex-shrink: 0;
  padding: 5px;
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.text2};
  border-top: 1px solid ${({ theme }) => theme.line};
`;

const ProjectPreview = ({ project }) => {
  const isVideo = /youtu\.?be/.test(project.webapp);
  return (
    <Preview>
      <img src={project.image} alt={project.title} />
      <h2>{project.title}</h2>
      <time>{project.date}</time>
      <Links>
        {project.webapp && (
          <Button as="a" $primary href={project.webapp} target="_blank" rel="noopener noreferrer">
            {isVideo ? <FiPlay /> : <FiExternalLink />}
            {isVideo ? "Watch demo" : "Open live site"}
          </Button>
        )}
        {project.github && (
          <Button as="a" href={project.github} target="_blank" rel="noopener noreferrer">
            <FaGithub />
            View code
          </Button>
        )}
      </Links>
      <p>{project.description}</p>
      <Tags>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </Tags>
    </Preview>
  );
};

const place = (folder, projectId = null) => ({ folder, projectId });

const Projects = ({ payload }) => {
  // Visited places, so Back and Forward work like Finder's
  const [history, setHistory] = useState(() => ({
    places: payload ? [place("all"), place("all", payload.projectId)] : [place("all")],
    index: payload ? 1 : 0,
  }));
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const scroll = useRef(null);

  const { folder, projectId } = history.places[history.index];
  const project = projects.find((p) => p.id === projectId);

  const go = (next) => {
    setQuery("");
    setHistory(({ places, index }) => {
      const now = places[index];
      if (now.folder === next.folder && now.projectId === next.projectId) return { places, index };
      return { places: [...places.slice(0, index + 1), next], index: index + 1 };
    });
  };
  const step = (by) => {
    setQuery("");
    setHistory((h) => ({ ...h, index: h.index + by }));
  };

  useEffect(() => {
    if (payload) go(place("all", payload.projectId));
  }, [payload]);

  useEffect(() => {
    scroll.current.scrollTop = 0;
  }, [folder, projectId]);

  const q = query.trim().toLowerCase();
  const files = inFolder(folder).filter(
    (p) => !q || [p.title, ...p.tags].some((text) => text.toLowerCase().includes(q))
  );
  const showPreview = project && !q;
  const label = FOLDERS.find((f) => f.value === folder).label;
  const FileItem = view === "grid" ? File : Row;
  const Files = view === "grid" ? Grid : Rows;

  return (
    <Split>
      <Sidebar data-drag>
        <SidebarTitle>Folders</SidebarTitle>
        {FOLDERS.map(({ value, label: name, Icon }) => (
          <SidebarItem
            key={value}
            type="button"
            $active={folder === value}
            aria-current={folder === value || undefined}
            onClick={() => go(place(value))}
          >
            <Icon />
            {name}
            <small>{inFolder(value).length}</small>
          </SidebarItem>
        ))}
      </Sidebar>
      <Main>
        <Toolbar data-drag>
          <IconButton type="button" aria-label="Back" disabled={!history.index} onClick={() => step(-1)}>
            <FiChevronLeft />
          </IconButton>
          <IconButton
            type="button"
            aria-label="Forward"
            disabled={history.index === history.places.length - 1}
            onClick={() => step(1)}
          >
            <FiChevronRight />
          </IconButton>
          <h1>{showPreview ? project.title : label}</h1>
          <Spacer />
          {!showPreview && (
            <>
              <IconButton type="button" aria-label="Icon view" aria-pressed={view === "grid"} $active={view === "grid"} onClick={() => setView("grid")}>
                <FiGrid />
              </IconButton>
              <IconButton type="button" aria-label="List view" aria-pressed={view === "list"} $active={view === "list"} onClick={() => setView("list")}>
                <FiList />
              </IconButton>
            </>
          )}
          <SearchField
            $width="clamp(84px, 24cqw, 170px)"
            placeholder="Search"
            aria-label="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Toolbar>
        <Scroll ref={scroll}>
          {showPreview ? (
            <ProjectPreview project={project} />
          ) : files.length ? (
            <Files>
              {files.map((p) => (
                <FileItem key={p.id} type="button" onClick={() => go(place(folder, p.id))}>
                  <img src={p.image} alt="" loading="lazy" draggable={false} />
                  <span>{p.title}</span>
                  <small>{p.date}</small>
                </FileItem>
              ))}
            </Files>
          ) : (
            <Empty>No projects match “{query}”</Empty>
          )}
        </Scroll>
        {!showPreview && (
          <Status>
            {files.length} {files.length === 1 ? "project" : "projects"}
          </Status>
        )}
      </Main>
    </Split>
  );
};

export default Projects;
