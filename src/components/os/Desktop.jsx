import React, { useEffect } from "react";
import styled from "styled-components";
import { AnimatePresence } from "framer-motion";
import { projects } from "../../data/constants";
import { APPS } from "./apps";
import Dock from "./Dock";
import { MENU_BAR_HEIGHT, useViewport } from "./layout";
import MenuBar from "./MenuBar";
import { useOS } from "./OSContext";
import Spotlight from "./Spotlight";
import Wallpaper from "./Wallpaper";
import Window from "./Window";

const SHORTCUT_COUNT = 4;

const Screen = styled.main`
  position: fixed;
  inset: 0;
  overflow: hidden;
`;

const Shortcuts = styled.div`
  position: absolute;
  top: ${MENU_BAR_HEIGHT + 18}px;
  right: 18px;
  display: grid;
  gap: 16px;
`;

const Shortcut = styled.button`
  width: 104px;
  padding: 6px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 1px 4px rgba(10, 20, 50, 0.85), 0 0 2px rgba(10, 20, 50, 0.6);
  img {
    display: block;
    width: 76px;
    height: 54px;
    margin: 0 auto 7px;
    object-fit: cover;
    border: 3px solid #fff;
    border-radius: 6px;
    box-shadow: 0 3px 10px rgba(10, 20, 50, 0.35);
  }
  &:hover,
  &:focus-visible {
    outline: none;
    background: rgba(16, 28, 66, 0.28);
  }
`;

const Desktop = () => {
  const { order, open, spotlight, setSpotlight } = useOS();
  const viewport = useViewport();

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSpotlight((shown) => !shown);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setSpotlight]);

  return (
    <Screen>
      <Wallpaper />
      <MenuBar isMobile={viewport.isMobile} />
      <Shortcuts>
        {projects.slice(0, SHORTCUT_COUNT).map((project) => (
          <Shortcut
            key={project.id}
            type="button"
            onClick={() => open("projects", { projectId: project.id })}
          >
            <img src={project.image} alt="" draggable={false} />
            {project.title}
          </Shortcut>
        ))}
      </Shortcuts>
      <AnimatePresence>
        {APPS.filter(({ id }) => order.includes(id)).map((app) => (
          <Window
            key={app.id}
            app={app}
            viewport={viewport}
            zIndex={10 + order.indexOf(app.id)}
          />
        ))}
      </AnimatePresence>
      <Dock isMobile={viewport.isMobile} vw={viewport.vw} />
      {spotlight && <Spotlight />}
    </Screen>
  );
};

export default Desktop;
