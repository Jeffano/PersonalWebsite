import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Bio } from "../data/constants";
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
  height: 64px;
  padding: 0 12px 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-radius: 999px;
  background: ${({ theme }) => theme.card + "CC"};
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid ${({ theme }) => theme.text_primary + "14"};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  transition: border-radius 0.2s ease;
  ${mobile} {
    height: 56px;
    padding: 0 6px 0 18px;
    border-radius: ${({ $isOpen }) => ($isOpen ? "20px 20px 0 0" : "999px")};
  }
`;

const NavLogo = styled.a`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  font-weight: 500;
  font-size: 18px;
  text-decoration: none;
  white-space: nowrap;
  color: ${({ theme }) => theme.text_primary};
  ${mobile} {
    font-size: 16px;
  }
`;

const Accent = styled.span`
  color: ${({ theme }) => theme.primary};
`;

const Bracket = styled(Accent)`
  font-size: 28px;
  line-height: 1;
  margin: 0 2px;
  ${mobile} {
    font-size: 22px;
  }
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  list-style: none;
  ${mobile} {
    display: none;
  }
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease-in-out;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const GithubButton = styled.a`
  border: 1px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  transition: background 0.2s ease-in-out;
  &:hover {
    background: ${({ theme }) => theme.primary + "14"};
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

const MobileMenu = styled.div`
  display: none;
  ${mobile} {
    display: flex;
  }
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  flex-direction: column;
  padding: 8px 12px 16px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_primary + "14"};
  border-top: none;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.1);
  transform-origin: top;
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  transform: ${({ $isOpen }) =>
    $isOpen ? "translateY(0)" : "translateY(-8px)"};
  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
`;

const MobileLink = styled.a`
  padding: 14px 12px;
  border-radius: 12px;
  font-size: 17px;
  font-weight: 500;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  -webkit-tap-highlight-color: transparent;
  &:active {
    background: ${({ theme }) => theme.primary + "14"};
    color: ${({ theme }) => theme.primary};
  }
`;

const MobileGithubButton = styled.a`
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  background: ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.white};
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
        <NavbarContainer $isOpen={isOpen}>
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

        <MobileMenu id="mobile-menu" $isOpen={isOpen} aria-hidden={!isOpen}>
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
            GitHub Profile
          </MobileGithubButton>
        </MobileMenu>
      </Bar>
    </Nav>
  );
};

export default Navbar;
