import React from "react";
import styled from "styled-components";
import { Bio, education, experiences, projects } from "../../data/constants";
import Portrait from "../../images/Jeffano.jpg";
import { useOS } from "../os/OSContext";
import { Button, Main, NARROW, Scroll, Toolbar } from "./ui";

const Page = styled(Main)`
  height: 100%;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 36px;
  align-items: center;
  min-height: 100%;
  padding: 8px 40px 32px;
  ${NARROW} {
    grid-template-columns: 1fr;
    gap: 22px;
    padding: 8px 22px 28px;
  }
`;

const Photo = styled.img`
  display: block;
  width: 210px;
  height: 210px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 0 0 5px ${({ theme }) => theme.card}, 0 10px 30px rgba(16, 28, 66, 0.28);
  ${NARROW} {
    width: 130px;
    height: 130px;
    margin: 0 auto;
  }
`;

const Name = styled.h1`
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.025em;
  ${NARROW} {
    text-align: center;
  }
`;

const Description = styled.p`
  margin: 8px 0 18px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text2};
`;

const Specs = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 5px 14px;
  margin-bottom: 20px;
  font-size: 13px;
  dt {
    text-align: right;
    font-weight: 600;
  }
  dd {
    color: ${({ theme }) => theme.text2};
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const About = () => {
  const { open } = useOS();
  const [job] = experiences;
  return (
    <Page>
      <Toolbar data-drag $lights style={{ borderBottom: 0 }} />
      <Scroll>
        <Layout>
          <Photo src={Portrait} alt={Bio.name} />
          <div>
            <Name>{Bio.name}</Name>
            <Description>{Bio.description}</Description>
            <Specs>
              <dt>Now</dt>
              <dd>{`${job.role}, ${job.company}`}</dd>
              <dt>Focus</dt>
              <dd>{Bio.roles.join(", ")}</dd>
              <dt>Degree</dt>
              <dd>{education[0].degree}</dd>
            </Specs>
            <Actions>
              <Button type="button" $primary onClick={() => open("projects")}>
                See {projects.length} projects
              </Button>
              <Button type="button" onClick={() => open("contact")}>
                Get in touch
              </Button>
              {Bio.resume && (
                <Button as="a" href={Bio.resume} target="_blank" rel="noopener noreferrer">
                  Resume
                </Button>
              )}
            </Actions>
          </div>
        </Layout>
      </Scroll>
    </Page>
  );
};

export default About;
