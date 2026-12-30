import React from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const LINKS = ["About", "Skills", "Experience", "Projects", "Education"];

// Floating navy panel, inset from the page edges like the navbar
const FooterContainer = styled.footer`
  position: relative;
  z-index: 1;
  margin: 0 16px 16px;
  padding: 28px 32px;
  border-radius: 24px;
  color: ${({ theme }) => theme.bg};
  background: ${({ theme }) => theme.primary};
  @media (max-width: 768px) {
    margin: 0 12px 12px;
    padding: 28px 20px;
  }
`;

const FooterWrapper = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 18px;
  }
`;

const Copyright = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.bg + "CC"};
  @media (max-width: 900px) {
    order: 3;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 24px;
  font-size: 14px;
  @media (max-width: 480px) {
    gap: 8px 14px;
    font-size: 13px;
  }
`;

const NavLink = styled.a`
  font-weight: 500;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
  @media (hover: hover) {
    &:hover {
      opacity: 0.7;
    }
  }
`;

const SocialLink = styled.a`
  justify-self: end;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid ${({ theme }) => theme.bg + "40"};
  border-radius: 50%;
  color: inherit;
  transition: background 0.2s ease, color 0.2s ease;
  svg {
    font-size: 20px;
  }
  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.bg};
      color: ${({ theme }) => theme.primary};
    }
  }
  @media (max-width: 900px) {
    justify-self: center;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterWrapper>
        <Copyright>
          &copy; {new Date().getFullYear()} {Bio.name}
        </Copyright>
        <Nav aria-label="Footer">
          {LINKS.map((link) => (
            <NavLink key={link} href={`#${link}`}>
              {link}
            </NavLink>
          ))}
        </Nav>
        <SocialLink
          href={Bio.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </SocialLink>
      </FooterWrapper>
    </FooterContainer>
  );
};

export default Footer;
