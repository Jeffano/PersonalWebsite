import React, { useEffect, useRef, useState } from "react";
import styled, { useTheme } from "styled-components";
import { FiMoon, FiSearch, FiSun } from "react-icons/fi";
import { Bio } from "../../data/constants";
import { APPS } from "./apps";
import { MENU_BAR_HEIGHT } from "./layout";
import { useOS } from "./OSContext";

const Bar = styled.header`
  position: absolute;
  z-index: 1000;
  inset: 0 0 auto;
  height: ${MENU_BAR_HEIGHT}px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  font-size: 13.5px;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) => theme.bar};
  user-select: none;
  /* On a pseudo-element so the menus below can blur what is behind them too */
  &::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0;
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    backdrop-filter: blur(24px) saturate(180%);
  }
`;

const barItem = `
  display: flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 6px;
  white-space: nowrap;
`;

const MenuButton = styled.button`
  ${barItem}
  font-weight: ${({ $bold }) => ($bold ? 700 : 400)};
  background: ${({ theme, $open }) => ($open ? theme.field : "transparent")};
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
  }
  svg {
    width: 16px;
    height: 16px;
  }
`;

const Logo = styled.span`
  font-family: ui-rounded, "SF Pro Rounded", system-ui, sans-serif;
  font-size: 15px;
  font-weight: 900;
  letter-spacing: -0.08em;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;
`;

const Clock = styled.time`
  ${barItem}
  padding-right: 6px;
  font-variant-numeric: tabular-nums;
`;

const MenuWrap = styled.div`
  position: relative;
`;

const Popup = styled.div`
  position: absolute;
  top: 28px;
  left: 0;
  min-width: 220px;
  padding: 5px;
  border-radius: 10px;
  background: ${({ theme }) => theme.popover};
  box-shadow: inset 0 0 0 1px ${({ theme }) => theme.rim}, 0 12px 36px rgba(10, 20, 50, 0.32);
  -webkit-backdrop-filter: blur(24px);
  backdrop-filter: blur(24px);
  hr {
    margin: 5px 10px;
    border: 0;
    border-top: 1px solid ${({ theme }) => theme.line};
  }
`;

const MenuItem = styled.button`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  padding: 5px 10px;
  border-radius: 6px;
  text-align: left;
  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
  &:not(:disabled):hover,
  &:focus-visible {
    outline: none;
    color: ${({ theme }) => theme.accentText};
    background: ${({ theme }) => theme.accent};
  }
`;

const Now = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);
  const date = now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return <Clock>{`${date}  ${time}`}</Clock>;
};

const visit = (url) => window.open(url, "_blank", "noopener,noreferrer");

const MenuBar = ({ isMobile }) => {
  const os = useOS();
  const theme = useTheme();
  const [openMenu, setOpenMenu] = useState(null);
  const bar = useRef(null);
  const active = APPS.find((app) => app.id === os.activeId);
  const none = !active;

  useEffect(() => {
    if (!openMenu) return undefined;
    const onPointerDown = (e) => {
      if (!bar.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu]);

  const themeLabel = theme.name === "dark" ? "Use Light Appearance" : "Use Dark Appearance";
  const menus = [
    {
      id: "logo",
      label: <Logo>JJ</Logo>,
      aria: "Main menu",
      items: [
        { label: `About ${Bio.name}`, run: () => os.open("about") },
        null,
        { label: themeLabel, run: os.toggleTheme },
        { label: "Search…", hint: "⌘K", run: () => os.setSpotlight(true) },
        null,
        { label: "Close All Windows", run: os.closeAll, disabled: !os.order.length },
      ],
    },
    {
      id: "app",
      label: active ? active.name : "Desktop",
      bold: true,
      items: [
        { label: "Minimize", run: () => os.minimize(os.activeId), disabled: none },
        { label: "Close Window", run: () => os.close(os.activeId), disabled: none },
      ],
    },
    {
      id: "go",
      label: "Go",
      items: APPS.map(({ id, name }) => ({ label: name, run: () => os.open(id) })),
    },
    {
      id: "window",
      label: "Window",
      items: [
        { label: "Zoom", run: () => os.zoom(os.activeId), disabled: none || isMobile },
        ...(os.order.length ? [null] : []),
        ...APPS.filter(({ id }) => os.windows[id]).map(({ id, name }) => ({
          label: name,
          hint: id === os.activeId ? "✓" : "",
          run: () => os.open(id),
        })),
      ],
    },
    {
      id: "links",
      label: "Links",
      items: [
        { label: "GitHub", hint: "↗", run: () => visit(Bio.github) },
        { label: "LinkedIn", hint: "↗", run: () => visit(Bio.linkedin) },
      ],
    },
  ].filter(({ id }) => !isMobile || id === "logo" || id === "app");

  const onKeyDown = (event) => {
    if (!openMenu) return;
    if (event.key === "Escape") {
      setOpenMenu(null);
      bar.current.querySelector(`[data-menu="${openMenu}"]`).focus();
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      const items = [...bar.current.querySelectorAll('[role="menuitem"]:not(:disabled)')];
      const index = items.indexOf(document.activeElement);
      const next = index < 0 ? (step > 0 ? 0 : items.length - 1) : index + step;
      items[(next + items.length) % items.length]?.focus();
    }
    const side = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (side) {
      const index = menus.findIndex(({ id }) => id === openMenu) + side;
      const next = menus[(index + menus.length) % menus.length].id;
      setOpenMenu(next);
      bar.current.querySelector(`[data-menu="${next}"]`).focus();
    }
  };

  return (
    <Bar ref={bar} onKeyDown={onKeyDown}>
      {menus.map(({ id, label, aria, bold, items }) => (
        <MenuWrap key={id}>
          <MenuButton
            type="button"
            data-menu={id}
            aria-label={aria}
            aria-haspopup="menu"
            aria-expanded={openMenu === id}
            $bold={bold}
            $open={openMenu === id}
            onClick={() => setOpenMenu(openMenu === id ? null : id)}
            onPointerEnter={(e) => e.pointerType === "mouse" && openMenu && setOpenMenu(id)}
          >
            {label}
          </MenuButton>
          {openMenu === id && (
            <Popup role="menu">
              {items.map((item, i) =>
                item ? (
                  <MenuItem
                    key={item.label}
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    onClick={() => {
                      setOpenMenu(null);
                      item.run();
                    }}
                  >
                    {item.label}
                    <span aria-hidden="true">{item.hint}</span>
                  </MenuItem>
                ) : (
                  <hr key={i} />
                )
              )}
            </Popup>
          )}
        </MenuWrap>
      ))}
      <Right>
        <MenuButton type="button" aria-label={themeLabel} title={themeLabel} onClick={os.toggleTheme}>
          {theme.name === "dark" ? <FiSun /> : <FiMoon />}
        </MenuButton>
        <MenuButton type="button" aria-label="Search" title="Search (⌘K)" onClick={() => os.setSpotlight(true)}>
          <FiSearch />
        </MenuButton>
        <Now />
      </Right>
    </Bar>
  );
};

export default MenuBar;
