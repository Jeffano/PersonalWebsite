import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Bio } from "../data/constants";
import { glass } from "../utils/glass";
import { CloseRounded, GitHub, MenuRounded } from "@mui/icons-material";

// Below this width the links collapse into the hamburger menu.
const MOBILE_BREAKPOINT = 900;
const mobile = `@media screen and (max-width: ${MOBILE_BREAKPOINT}px)`;

const LINKS = ["About", "Skills", "Experience", "Projects", "Education"];

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  padding: 16px 16px 0;
  pointer-events: none;
  ${mobile} {
    padding: 10px 12px 0;
  }
`;

const Bar = styled.div`
  position: relative;
  pointer-events: auto;
  width: 100%;
  max-width: 1100px;
`;

const NavbarContainer = styled.div`
  ${glass}
  height: 60px;
  padding: 0 10px 0 22px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  border-radius: 999px;
  ${mobile} {
    display: flex;
    justify-content: space-between;
    height: 56px;
    padding: 0 6px 0 18px;
  }
`;

const NavLogo = styled.a`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  white-space: nowrap;
  color: ${({ theme }) => theme.text_primary};
`;

const Accent = styled.span`
  color: ${({ theme }) => theme.primary};
`;

const Bracket = styled(Accent)`
  font-size: 20px;
  font-weight: 500;
  line-height: 1;
  margin: 0 3px;
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  list-style: none;
  ${mobile} {
    display: none;
  }
`;

const NavLink = styled.a`
  display: block;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  transition: background 0.2s ease, color 0.2s ease;
  @media (hover: hover) {
    &:hover {
      color: ${({ theme }) => theme.primary};
      background: ${({ theme }) => theme.primary + "14"};
    }
  }
`;

const GithubButton = styled.a`
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px 0 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.card + "99"};
  border: 1px solid ${({ theme }) => theme.primary + "33"};
  transition: background 0.2s ease, color 0.2s ease;
  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.primary};
      color: ${({ theme }) => theme.bg};
    }
  }
  ${mobile} {
    display: none;
  }
`;

const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  &:active {
    background: ${({ theme }) => theme.primary + "14"};
  }
  ${mobile} {
    display: flex;
  }
`;

// A compact glass card under the menu button, with the links split by hairlines.
const MobileMenu = styled.div`
  ${glass}
  display: none;
  ${mobile} {
    display: flex;
  }
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: min(100%, 280px);
  flex-direction: column;
  padding: 8px 20px 20px;
  border-radius: 24px;
  transform-origin: top right;
  transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
    visibility 0.2s;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  transform: ${({ $isOpen }) =>
    $isOpen ? "none" : "translateY(-8px) scale(0.96)"};
  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
`;

const MobileLink = styled.a`
  padding: 13px 2px;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  border-bottom: 1px solid ${({ theme }) => theme.primary + "1A"};
  transition: color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  &:active {
    color: ${({ theme }) => theme.primary};
  }
  @media (hover: hover) {
    &:hover {
      color: ${({ theme }) => theme.primary};
    }
  }
`;

// Same outlined pill as the desktop header, shown at the bottom of the menu.
const MobileGithubButton = styled(GithubButton)`
  ${mobile} {
    display: flex;
    justify-content: center;
    height: 44px;
    margin-top: 20px;
  }
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const barRef = useRef(null);

  // Close the menu on outside tap, Escape, or when resizing up to desktop.
  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) setIsOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const onResize = () =>
      window.innerWidth > MOBILE_BREAKPOINT && setIsOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <Nav>
      <Bar ref={barRef}>
        <NavbarContainer>
          <NavLogo href="#About" onClick={close}>
            <Bracket>&lt;</Bracket>Jeffano<Accent>/</Accent>John
            <Bracket>&gt;</Bracket>
          </NavLogo>

          <NavItems>
            {LINKS.map((link) => (
              <li key={link}>
                <NavLink href={`#${link}`}>{link}</NavLink>
              </li>
            ))}
          </NavItems>

          <GithubButton
            href={Bio.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub fontSize="small" />
            GitHub
          </GithubButton>

          <MenuButton
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <CloseRounded /> : <MenuRounded />}
          </MenuButton>
        </NavbarContainer>

        <MobileMenu
          id="mobile-menu"
          $isOpen={isOpen}
          $tint="E6"
          aria-hidden={!isOpen}
        >
          {LINKS.map((link) => (
            <MobileLink
              key={link}
              href={`#${link}`}
              onClick={close}
              tabIndex={isOpen ? 0 : -1}
            >
              {link}
            </MobileLink>
          ))}
          <MobileGithubButton
            href={Bio.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            tabIndex={isOpen ? 0 : -1}
          >
            <GitHub fontSize="small" />
            GitHub
          </MobileGithubButton>
        </MobileMenu>
      </Bar>
    </Nav>
  );
};

export default Navbar;
