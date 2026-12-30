import React from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import Typewriter from "typewriter-effect";
import HeroImg from "../../images/Jeffano.jpg";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { ArrowOutwardRounded } from "@mui/icons-material";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
} from "../../utils/motion";

const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  padding: 80px 30px;
  z-index: 1;

  @media (max-width: 960px) {
    padding: 66px 16px;
  }

  @media (max-width: 640px) {
    padding: 32px 16px;
  }
`;
const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 64px;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 32px;
  }
`;
const HeroLeftContainer = styled.div`
  width: 100%;
  order: 1;
  @media (max-width: 960px) {
    order: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;
const HeroRightContainer = styled.div`
  flex-shrink: 0;
  order: 2;
  @media (max-width: 960px) {
    order: 1;
  }
`;

const Greeting = styled.span`
  display: block;
  font-weight: 500;
  font-size: 20px;
  line-height: 32px;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 960px) {
    font-size: 16px;
    line-height: 26px;
  }
`;

const Title = styled.h1`
  font-weight: 600;
  font-size: 64px;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.15;

  @media (max-width: 960px) {
    text-align: center;
    font-size: 44px;
  }

  @media (max-width: 640px) {
    font-size: 40px;
  }

  ${Greeting} {
    letter-spacing: 0;
  }
`;

const TextLoop = styled.div`
  font-weight: 500;
  font-size: 24px;
  display: flex;
  gap: 8px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 36px;
  margin: 8px 0 24px;

  @media (max-width: 960px) {
    justify-content: center;
    font-size: 19px;
    line-height: 30px;
    margin-bottom: 20px;
  }
`;

const Span = styled.div`
  color: ${({ theme }) => theme.primary};
`;

const SubTitle = styled.div`
  font-size: 16px;
  line-height: 28px;
  max-width: 560px;
  margin-bottom: 32px;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 960px) {
    text-align: center;
    font-size: 15px;
    line-height: 26px;
  }
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 48px;
  padding: 0 24px 0 28px;
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  color: ${({ theme }) => theme.bg};
  background: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary};
  border-radius: 999px;
  transition: background 0.2s ease, color 0.2s ease;

  svg {
    font-size: 18px;
    transition: transform 0.2s ease;
  }

  @media (hover: hover) {
    &:hover {
      background: transparent;
      color: ${({ theme }) => theme.primary};
    }
    &:hover svg {
      transform: translate(2px, -2px);
    }
  }
`;

const Img = styled.img`
  display: block;
  width: 400px;
  height: 400px;
  object-fit: cover;
  border-radius: 28px;
  border: 1px solid ${({ theme }) => theme.primary + "1A"};

  @media (max-width: 960px) {
    width: 320px;
    height: 320px;
  }

  @media (max-width: 640px) {
    width: 240px;
    height: 240px;
    border-radius: 24px;
  }
`;

const Hero = () => {
  return (
    <div id="About">
      <HeroContainer>
        <motion.div
          {...headContainerAnimation}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <HeroInnerContainer>
            <HeroLeftContainer>
              <motion.div {...headTextAnimation}>
                <Title>
                  <Greeting>Hi, I am</Greeting>
                  {Bio.name}
                </Title>
                <TextLoop>
                  I am a
                  <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </Span>
                </TextLoop>
              </motion.div>

              <motion.div {...headContentAnimation}>
                <SubTitle>{Bio.description}</SubTitle>
              </motion.div>

              <ResumeButton href={Bio.resume} target="_blank">
                Resume
                <ArrowOutwardRounded />
              </ResumeButton>
            </HeroLeftContainer>
            <HeroRightContainer>
              <motion.div {...headContentAnimation}>
                <Tilt>
                  <Img src={HeroImg} alt="Jeffano John" />
                </Tilt>
              </motion.div>
            </HeroRightContainer>
          </HeroInnerContainer>
        </motion.div>
      </HeroContainer>
    </div>
  );
};

export default Hero;
