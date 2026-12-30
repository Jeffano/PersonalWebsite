import React, { useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft } from "react-icons/fi";
import { education } from "../../data/constants";
import { IconButton, Main, NARROW, Scroll, Toolbar } from "./ui";

const COVERS = [
  ["#5B3A8C", "#3E2468"],
  ["#304B8E", "#1D3065"],
  ["#2C8C99", "#19626D"],
];

const Page = styled(Main)`
  height: 100%;
`;

const Shelf = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 190px));
  justify-content: center;
  align-content: center;
  gap: 34px;
  min-height: 100%;
  padding: 24px 32px 40px;
  ${NARROW} {
    grid-template-columns: repeat(auto-fit, minmax(140px, 170px));
    gap: 24px;
    padding: 20px;
  }
`;

const Cover = styled(motion.button)`
  position: relative;
  display: flex;
  flex-direction: column;
  aspect-ratio: 5 / 7;
  padding: 20px 16px 16px 28px;
  text-align: left;
  color: #fff;
  border-radius: 4px 10px 10px 4px;
  background: linear-gradient(150deg, ${({ $colors }) => $colors.join(", ")});
  box-shadow: 0 14px 26px rgba(16, 28, 66, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  /* Spine crease */
  &::before {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 14px;
    border-radius: 4px 0 0 4px;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0.2), rgba(0, 0, 0, 0.28));
  }
  b {
    font-family: ui-serif, "New York", Georgia, serif;
    font-size: 17px;
    line-height: 1.25;
  }
  small {
    margin-top: auto;
    font-size: 12px;
    line-height: 1.35;
    opacity: 0.88;
  }
  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.accent};
    outline-offset: 4px;
  }
`;

const Seal = styled.img`
  width: 42px;
  height: 42px;
  margin-bottom: 14px;
  padding: 4px;
  object-fit: contain;
  border-radius: 50%;
  background: #fff;
`;

const Spread = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: calc(100% - 48px);
  margin: 20px 28px 28px;
  color: #2b2a26;
  font-family: ui-serif, "New York", Georgia, serif;
  border-radius: 8px;
  background: #fbf7ea;
  box-shadow: 0 0 0 7px ${({ $colors }) => $colors[0]}, 0 16px 34px rgba(16, 28, 66, 0.35);
  ${NARROW} {
    grid-template-columns: 1fr;
    margin: 18px;
  }
`;

const Sheet = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 30px;
  line-height: 1.65;
  &:first-child {
    align-items: center;
    text-align: center;
    background: linear-gradient(270deg, rgba(70, 50, 10, 0.17), transparent 14%);
  }
  &:last-child {
    background: linear-gradient(90deg, rgba(70, 50, 10, 0.17), transparent 14%);
  }
  h2 {
    font-size: 23px;
    line-height: 1.25;
  }
  dl {
    display: flex;
    gap: 28px;
    margin-bottom: 16px;
  }
  dt {
    font-size: 12.5px;
    color: #706a5b;
  }
  dd {
    font-weight: 600;
    line-height: 1.35;
  }
  ${NARROW} {
    padding: 22px;
    &&:first-child,
    &&:last-child {
      background: none;
    }
  }
`;

const Education = () => {
  const [openId, setOpenId] = useState(null);
  const index = education.findIndex((entry) => entry.id === openId);
  const book = education[index];
  const colors = (i) => COVERS[i % COVERS.length];

  return (
    <Page>
      <Toolbar data-drag $lights>
        {book && (
          <IconButton type="button" aria-label="Back to the bookshelf" onClick={() => setOpenId(null)}>
            <FiChevronLeft />
          </IconButton>
        )}
        <h1>{book ? book.school : "Education"}</h1>
      </Toolbar>
      <Scroll>
        <AnimatePresence mode="wait" initial={false}>
          {book ? (
            <Spread
              key={book.id}
              $colors={colors(index)}
              initial={{ opacity: 0, scaleX: 0.55 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
            >
              <Sheet>
                <Seal src={book.img} alt="" style={{ width: 76, height: 76 }} />
                <h2>{book.degree}</h2>
                <p>{book.school}</p>
              </Sheet>
              <Sheet>
                <dl>
                  <div>
                    <dt>Dates</dt>
                    <dd>{book.date}</dd>
                  </div>
                  <div>
                    <dt>Grade</dt>
                    <dd>{book.grade}</dd>
                  </div>
                </dl>
                <p>{book.desc}</p>
              </Sheet>
            </Spread>
          ) : (
            <Shelf key="shelf">
              {education.map((entry, i) => (
                <Cover
                  key={entry.id}
                  type="button"
                  $colors={colors(i)}
                  whileHover={{ y: -8, rotate: -1 }}
                  onClick={() => setOpenId(entry.id)}
                >
                  <Seal src={entry.img} alt="" />
                  <b>{entry.degree}</b>
                  <small>{entry.school}</small>
                </Cover>
              ))}
            </Shelf>
          )}
        </AnimatePresence>
      </Scroll>
    </Page>
  );
};

export default Education;
