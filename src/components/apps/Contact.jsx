import React, { useState } from "react";
import styled from "styled-components";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { Bio } from "../../data/constants";
import { Button, Main, NARROW, Spacer, Toolbar } from "./ui";

const Page = styled(Main)`
  height: 100%;
`;

const Line = styled.label`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 18px;
  min-height: 42px;
  color: ${({ theme }) => theme.text2};
  border-bottom: 1px solid ${({ theme }) => theme.line};
  a {
    padding: 2px 9px;
    border-radius: 6px;
    text-decoration: none;
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
  input {
    flex: 1;
    min-width: 0;
    height: 40px;
    border: 0;
    outline: 0;
    background: none;
    color: ${({ theme }) => theme.text};
    @media (pointer: coarse) {
      font-size: 16px;
    }
  }
`;

const Message = styled.textarea`
  flex: 1;
  min-height: 0;
  padding: 16px 18px;
  resize: none;
  border: 0;
  outline: 0;
  line-height: 1.55;
  background: none;
  &::placeholder {
    color: ${({ theme }) => theme.text2};
  }
  @media (pointer: coarse) {
    font-size: 16px;
  }
`;

const Footer = styled.footer`
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-top: 1px solid ${({ theme }) => theme.line};
  p {
    flex: 1 1 200px;
    font-size: 12.5px;
    color: ${({ theme }) => theme.text2};
    ${NARROW} {
      flex-basis: 100%;
    }
  }
`;

const Contact = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const mailto = `mailto:${Bio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  return (
    <Page>
      <Toolbar data-drag $lights>
        <h1>{subject || "New Message"}</h1>
        <Spacer />
        <Button as="a" $primary href={mailto}>
          <FiSend />
          Send
        </Button>
      </Toolbar>
      <Line as="div">
        To:
        <a href={`mailto:${Bio.email}`}>{Bio.email}</a>
      </Line>
      <Line>
        Subject:
        <input value={subject} onChange={(e) => setSubject(e.target.value)} />
      </Line>
      <Message
        aria-label="Message"
        placeholder="Questions, opportunities, or just saying hi. Write it here."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Footer>
        <p>Send opens this message in your own email app.</p>
        <Button as="a" href={Bio.linkedin} target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn />
          LinkedIn
        </Button>
        <Button as="a" href={Bio.github} target="_blank" rel="noopener noreferrer">
          <FaGithub />
          GitHub
        </Button>
      </Footer>
    </Page>
  );
};

export default Contact;
