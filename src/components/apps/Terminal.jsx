import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Bio, education, experiences, projects, skills } from "../../data/constants";
import { APPS } from "../os/apps";
import { useOS } from "../os/OSContext";
import { Toolbar } from "./ui";

const PROMPT = "guest@jeffano ~ %";

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: #e4e9f5;
  background: rgba(14, 20, 40, 0.93);
`;

const Output = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 16px;
  font: 13px/1.6 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  cursor: text;
  pre {
    font: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  b {
    font-weight: 600;
    color: #83d7ea;
  }
  form {
    display: flex;
    gap: 8px;
  }
  input {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    caret-color: #83d7ea;
    @media (pointer: coarse) {
      font-size: 16px;
    }
  }
`;

const HELP = `about              who I am
projects           list every project
project <number>   open one of them
experience         where I have worked
education          where I studied
skills             what I work with
contact            how to reach me
open <app>         open an app, e.g. open skills
theme              switch light and dark
clear              clear the screen`;

const Terminal = () => {
  const { open, toggleTheme } = useOS();
  const [lines, setLines] = useState([{ text: `Hi, I'm ${Bio.name}. Type "help" to see what you can do here.` }]);
  const [input, setInput] = useState("");
  const [past, setPast] = useState([]);
  const [cursor, setCursor] = useState(0);
  const field = useRef(null);

  useEffect(() => {
    field.current.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const run = (command, argument) => {
    switch (command) {
      case "help":
        return HELP;
      case "about":
      case "whoami":
        return `${Bio.name}\n${Bio.roles.join(", ")}\n\n${Bio.description}`;
      case "projects":
      case "ls":
        return projects.map((p, i) => `${String(i + 1).padStart(2)}  ${p.title}`).join("\n");
      case "project": {
        const project = projects[Number(argument) - 1];
        if (!project) return `Pick a number from 1 to ${projects.length}, e.g. project 1`;
        open("projects", { projectId: project.id });
        return `Opening ${project.title}`;
      }
      case "experience":
        return experiences.map((e) => `${e.role}, ${e.company}\n    ${e.date}`).join("\n");
      case "education":
        return education.map((e) => `${e.degree}\n    ${e.school}, ${e.date}`).join("\n");
      case "skills":
        return skills.map((g) => `${g.title}\n    ${g.skills.map((s) => s.name).join(", ")}`).join("\n");
      case "contact":
        return `${Bio.email}\n${Bio.linkedin}\n${Bio.github}`;
      case "open": {
        const app = APPS.find(({ id }) => id === argument.toLowerCase());
        if (!app) return `Apps: ${APPS.map(({ id }) => id).join(", ")}`;
        open(app.id);
        return `Opening ${app.name}`;
      }
      case "theme":
        toggleTheme();
        return "Switched appearance";
      case "sudo":
        return "Nice try.";
      default:
        return `command not found: ${command}. Type "help" for the list.`;
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const entry = input.trim();
    setInput("");
    if (!entry) return;
    setPast([...past, entry]);
    setCursor(past.length + 1);
    const [command, ...rest] = entry.split(/\s+/);
    if (command.toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    setLines([...lines, { prompt: entry }, { text: run(command.toLowerCase(), rest.join(" ")) }]);
  };

  const onKeyDown = (event) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.min(Math.max(cursor + step, 0), past.length);
    setCursor(next);
    setInput(past[next] || "");
  };

  return (
    <Shell>
      <Toolbar data-drag $lights style={{ borderColor: "rgba(255,255,255,.1)" }}>
        <h1>Terminal</h1>
      </Toolbar>
      <Output
        onClick={() => window.getSelection().isCollapsed && field.current.focus()}
      >
        <div role="log">
          {lines.map(({ prompt, text }, i) => (
            <pre key={i}>
              {prompt ? (
                <>
                  <b>{PROMPT}</b> {prompt}
                </>
              ) : (
                text
              )}
            </pre>
          ))}
        </div>
        <form onSubmit={onSubmit}>
          <b>{PROMPT}</b>
          <input
            ref={field}
            autoFocus
            aria-label="Terminal command"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </form>
      </Output>
    </Shell>
  );
};

export default Terminal;
