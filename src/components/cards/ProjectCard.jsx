import React from "react";
import styled from "styled-components";

const Card = styled.div`
  width: 100%;
  max-width: 330px;
  cursor: pointer;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.primary + "1A"};
  box-shadow: 0 4px 24px rgba(48, 75, 142, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 40px rgba(48, 75, 142, 0.2);
    border-color: ${({ theme }) => theme.primary + "40"};
  }
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  flex-shrink: 0;
  object-fit: cover;
  object-position: top;
  background-color: ${({ theme }) => theme.white};
`;

const Header = styled.div`
  width: 100%;
  flex-shrink: 0;
  padding: 12px 20px;
  background: ${({ theme }) => theme.primary};
`;

const Tags = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.div`
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.primary};
  background-color: ${({ theme }) => theme.primary + "15"};
  padding: 2px 8px;
  border-radius: 10px;
`;

const Details = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 20px 20px;
`;

const Title = styled.div`
  font-size: 20px;
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.bg};
  display: -webkit-box;
  max-width: 100%;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DateText = styled.div`
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.bg + "CC"};
  @media only screen and (max-width: 768px) {
    font-size: 10px;
  }
`;

const Description = styled.div`
  font-size: 15px;
  line-height: 1.5;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary};
  overflow: hidden;
  display: -webkit-box;
  max-width: 100%;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
`;

const Members = styled.div`
  display: flex;
  align-items: center;
  padding-left: 10px;
`;

const Avatar = styled.img`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  margin-left: -10px;
  background-color: ${({ theme }) => theme.white};
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  border: 3px solid ${({ theme }) => theme.card};
`;

const ProjectCard = ({ project, setOpenModal }) => {
  return (
    <Card onClick={() => setOpenModal({ state: true, project: project })}>
      <Image src={project.image} alt={project.title} />
      <Header>
        <Title>{project.title}</Title>
        <DateText>{project.date}</DateText>
      </Header>
      <Details>
        <Tags>
          {project.tags?.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Tags>
        <Description>{project.description}</Description>
      </Details>
      <Members>
        {project.member?.map((member, index) => (
          <Avatar key={index} src={member.img} alt="" />
        ))}
      </Members>
    </Card>
  );
};

export default ProjectCard;