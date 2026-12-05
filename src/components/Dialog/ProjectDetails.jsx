import { CloseRounded, GitHub, LinkedIn } from "@mui/icons-material";
import { Modal } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";
import styled from "styled-components";

// Animation settings: a soft spring that settles quickly without bouncing.
const spring = { type: "spring", stiffness: 320, damping: 30 };

const Backdrop = styled(motion.div)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background-color: rgba(17, 24, 39, 0.35);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  outline: none;
`;

const Wrapper = styled(motion.div)`
  max-width: 800px;
  width: 100%;
  border-radius: 20px;
  margin: 50px 12px;
  height: min-content;
  background-color: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  padding: 20px;
  display: flex;
  flex-direction: column;
  position: relative;
  box-shadow: 0 24px 64px rgba(17, 24, 39, 0.18);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.bgLight};
  transition: background 0.2s ease, color 0.2s ease;
  &:hover {
    color: ${({ theme }) => theme.text_primary};
    background: ${({ theme }) => theme.text_primary + "14"};
  }
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 8px 6px 0px 6px;
  @media only screen and (max-width: 600px) {
    font-size: 24px;
    margin: 6px 6px 0px 6px;
  }
`;

const DateText = styled.div`
  font-size: 16px;
  margin: 2px 6px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Desc = styled.div`
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_primary};
  margin: 8px 6px;
  @media only screen and (max-width: 600px) {
    font-size: 14px;
    margin: 6px 6px;
  }
`;

const Image = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
  margin-top: 40px;
  border: 1px solid rgba(17, 24, 39, 0.06);
`;

const Label = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 8px 6px;
  @media only screen and (max-width: 600px) {
    font-size: 16px;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin: 8px 0px;
  @media only screen and (max-width: 600px) {
    margin: 4px 0px;
  }
`;

const Tag = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: ${({ theme }) => theme.primary};
  margin: 4px;
  padding: 4px 8px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.primary + "15"};
  @media only screen and (max-width: 600px) {
    font-size: 12px;
  }
`;

const Members = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-wrap: wrap;
  margin: 12px 6px;
  @media only screen and (max-width: 600px) {
    margin: 4px 6px;
  }
`;

const Member = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const MemberImage = styled.img`
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 4px;
  box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.3);
  @media only screen and (max-width: 600px) {
    width: 32px;
    height: 32px;
  }
`;

const MemberName = styled.div`
  font-size: 16px;
  font-weight: 500;
  width: 200px;
  color: ${({ theme }) => theme.text_primary};
  @media only screen and (max-width: 600px) {
    font-size: 14px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  margin: 12px 0px 0px;
  gap: 12px;
`;

const Button = styled.a`
  width: 100%;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  padding: 12px 16px;
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  transition: filter 0.2s ease, background 0.2s ease;
  color: ${({ theme }) => theme.white};
  background-color: ${({ theme }) => theme.primary};
  &:hover {
    filter: brightness(1.1);
  }
  ${({ $dull, theme }) =>
    $dull &&
    `
    color: ${theme.text_primary};
    background-color: ${theme.bgLight};
    &:hover {
      filter: none;
      background-color: ${theme.text_primary + "14"};
    }
  `}
  @media only screen and (max-width: 600px) {
    font-size: 14px;
  }
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const project = openModal?.project;
  const close = () => setOpenModal({ state: false, project: null });

  return (
    <Modal open onClose={close} hideBackdrop>
      <Backdrop
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        // Close when the dimmed area (not the window itself) is clicked
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <Wrapper
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={spring}
        >
          <CloseButton onClick={close} aria-label="Close">
            <CloseRounded fontSize="small" />
          </CloseButton>
          <Image src={project?.image} alt={project?.title} />
          <Title>{project?.title}</Title>
          <DateText>{project?.date}</DateText>
          <Tags>
            {project?.tags?.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </Tags>
          <Desc>{project?.description}</Desc>
          {project?.member && (
            <>
              <Label>Members</Label>
              <Members>
                {project.member.map((member, index) => (
                  <Member key={index}>
                    <MemberImage src={member.img} alt={member.name} />
                    <MemberName>{member.name}</MemberName>
                    <a href={member.github} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
                      <GitHub />
                    </a>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
                      <LinkedIn />
                    </a>
                  </Member>
                ))}
              </Members>
            </>
          )}
          <ButtonGroup>
            {project?.github && (
              <Button $dull href={project.github} target="_blank" rel="noopener noreferrer">
                View Code
              </Button>
            )}
            {project?.webapp && (
              <Button href={project.webapp} target="_blank" rel="noopener noreferrer">
                View Live App
              </Button>
            )}
          </ButtonGroup>
        </Wrapper>
      </Backdrop>
    </Modal>
  );
};

export default ProjectDetails;