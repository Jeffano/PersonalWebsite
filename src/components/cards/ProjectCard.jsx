import React from "react";
import styled from "styled-components";

// Only the first few tags show on the card; the project modal lists them all
const MAX_TAGS = 2;

const Image = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.5s ease;
`;

const ImageFrame = styled.div`
  width: 100%;
  aspect-ratio: 16 / 10;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.white};
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 16px 8px 8px;
`;

const DateText = styled.div`
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.text_secondary};
  transition: color 0.3s ease;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-top: 4px;
`;

const Title = styled.div`
  font-size: 17px;
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.primary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.3s ease;
`;

const Arrow = styled.svg`
  width: 18px;
  height: 18px;
  margin-top: 3px;
  flex-shrink: 0;
  color: ${({ theme }) => theme.primary};
  transition: transform 0.3s ease, color 0.3s ease;
`;

const Description = styled.div`
  margin: 8px 0 14px;
  font-size: 13px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.3s ease;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto; /* keeps tags on the same line across a row */
`;

const Tag = styled.div`
  font-size: 11px;
  font-weight: 500;
  padding: 2px 9px;
  border-radius: 999px;
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary + "33"};
  transition: color 0.3s ease, border-color 0.3s ease;
`;

const Card = styled.div`
  width: 100%;
  min-width: 0;
  padding: 10px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.primary + "1A"};
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;

  /* Only where a real pointer exists, so the hover state doesn't stick after a tap */
  @media (hover: hover) {
    &:hover {
      transform: translateY(-6px);
      background: ${({ theme }) => theme.primary};
      box-shadow: 0 18px 40px rgba(48, 75, 142, 0.28);
    }
    &:hover ${Image} {
      transform: scale(1.05);
    }
    &:hover ${Title}, &:hover ${Arrow}, &:hover ${Description}, &:hover ${DateText} {
      color: ${({ theme }) => theme.bg};
    }
    &:hover ${Arrow} {
      transform: translate(2px, -2px);
    }
    &:hover ${Tag} {
      color: ${({ theme }) => theme.bg};
      border-color: ${({ theme }) => theme.bg + "66"};
    }
  }
`;

const ProjectCard = ({ project, setOpenModal }) => {
  const tags = project.tags ?? [];
  const hiddenTags = tags.length - MAX_TAGS;

  return (
    <Card onClick={() => setOpenModal({ state: true, project: project })}>
      <ImageFrame>
        <Image src={project.image} alt={project.title} />
      </ImageFrame>
      <Content>
        <DateText>{project.date}</DateText>
        <TitleRow>
          <Title>{project.title}</Title>
          <Arrow
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </Arrow>
        </TitleRow>
        <Description>{project.description}</Description>
        <Tags>
          {tags.slice(0, MAX_TAGS).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {hiddenTags > 0 && <Tag>+{hiddenTags}</Tag>}
        </Tags>
      </Content>
    </Card>
  );
};

export default ProjectCard;
