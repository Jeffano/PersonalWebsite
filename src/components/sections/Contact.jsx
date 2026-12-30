import React from "react";
import styled from "styled-components";
import { ArrowOutwardRounded } from "@mui/icons-material";

const Container = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  z-index: 1;
  align-items: center;
  @media (max-width: 960px) {
    padding: 0px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1350px;
  padding: 60px 16px 64px;
  gap: 12px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

const Title = styled.div`
  font-size: 52px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 600px;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 16px;
  }
`;

const ContactInfo = styled.div`
  width: 100%;
  max-width: 760px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
  @media (max-width: 720px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

const Link = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px;
  text-decoration: none;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.primary + "1A"};
  border-radius: 20px;
  transition: background 0.25s ease, color 0.25s ease;
  svg {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  }
  svg:last-child {
    width: 18px;
    height: 18px;
    transition: transform 0.25s ease;
  }
  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.primary};
      color: ${({ theme }) => theme.bg};
    }
    &:hover * {
      color: inherit;
    }
    &:hover svg:last-child {
      transform: translate(2px, -2px);
    }
  }
`;

const LinkText = styled.div`
  flex: 1;
  min-width: 0;
`;

const LinkLabel = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  transition: color 0.25s ease;
`;

const LinkValue = styled.div`
  font-size: 15px;
  font-weight: 500;
  overflow-wrap: anywhere;
`;

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const Contact = () => {
  return (
    <Container>
      <Wrapper>
        <Title>Contact</Title>
        <Desc>
          Feel free to reach out to me for any questions or opportunities!
        </Desc>
        <ContactInfo>
          <Link href="mailto:jeffanojohn@gmail.com">
            <MailIcon />
            <LinkText>
              <LinkLabel>Email</LinkLabel>
              <LinkValue>jeffanojohn@gmail.com</LinkValue>
            </LinkText>
            <ArrowOutwardRounded />
          </Link>
          <Link href="https://www.linkedin.com/in/jeffanojohn/" target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
            <LinkText>
              <LinkLabel>LinkedIn</LinkLabel>
              <LinkValue>linkedin.com/in/jeffanojohn</LinkValue>
            </LinkText>
            <ArrowOutwardRounded />
          </Link>
        </ContactInfo>
      </Wrapper>
    </Container>
  );
};

export default Contact;