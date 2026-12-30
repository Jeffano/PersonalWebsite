import styled from "styled-components";

// Pieces shared by the app windows. Below NARROW the sidebar becomes a strip on top.
// The queries measure the window (see `container-type` in os/Window.jsx).
export const NARROW = "@container (max-width: 620px)";
export const TOOLBAR_HEIGHT = 52;

export const Split = styled.div`
  display: flex;
  height: 100%;
  ${NARROW} {
    flex-direction: column;
  }
`;

export const Sidebar = styled.aside`
  flex: 0 0 ${({ $width = 210 }) => $width}px;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: ${TOOLBAR_HEIGHT}px 10px 10px;
  overflow-y: auto;
  background: ${({ theme }) => theme.sidebar};
  border-right: 1px solid ${({ theme }) => theme.line};
  ${NARROW} {
    flex: none;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    padding: 44px 10px 8px;
    overflow: auto hidden;
    border-right: 0;
    border-bottom: 1px solid ${({ theme }) => theme.line};
    scrollbar-width: none;
  }
`;

export const SidebarTitle = styled.h2`
  padding: 6px 10px 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text2};
  ${NARROW} {
    display: none;
  }
`;

export const SidebarItem = styled.button`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 8px;
  text-align: left;
  background: ${({ theme, $active }) => ($active ? theme.accentSoft : "transparent")};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.accent};
  }
  small {
    margin-left: auto;
    font-size: 12px;
    font-weight: 400;
    color: ${({ theme }) => theme.text2};
  }
  &:hover {
    background: ${({ theme, $active }) => ($active ? theme.accentSoft : theme.hover)};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: -2px;
  }
  ${NARROW} {
    width: auto;
    white-space: nowrap;
  }
`;

export const Main = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: ${({ theme }) => theme.window};
`;

export const Toolbar = styled.header`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  height: ${TOOLBAR_HEIGHT}px;
  padding: 0 14px;
  /* Room for the red, yellow and green buttons when there is no sidebar */
  padding-left: ${({ $lights }) => ($lights ? 88 : 14)}px;
  border-bottom: 1px solid ${({ theme }) => theme.line};
  h1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 15px;
    font-weight: 700;
  }
`;

export const Spacer = styled.span`
  flex: 1;
`;

export const Scroll = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

export const IconButton = styled.button`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 30px;
  height: 28px;
  border-radius: 7px;
  color: ${({ theme }) => theme.text2};
  background: ${({ theme, $active }) => ($active ? theme.field : "transparent")};
  svg {
    width: 17px;
    height: 17px;
  }
  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
  &:not(:disabled):hover {
    background: ${({ theme }) => theme.field};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
  }
`;

export const SearchField = styled.input.attrs({ type: "search" })`
  width: ${({ $width = "170px" }) => $width};
  min-width: 0;
  height: 28px;
  padding: 0 10px;
  /* iOS zooms the page when a field is smaller than 16px */
  @media (pointer: coarse) {
    font-size: 16px;
  }
  border: 0;
  border-radius: 8px;
  background: ${({ theme }) => theme.field};
  &::placeholder {
    color: ${({ theme }) => theme.text2};
  }
  &:focus {
    outline: 2px solid ${({ theme }) => theme.accent};
  }
`;

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 32px;
  padding: 0 15px;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  color: ${({ theme, $primary }) => ($primary ? theme.accentText : theme.text)};
  background: ${({ theme, $primary }) => ($primary ? theme.accent : theme.field)};
  &:hover {
    filter: brightness(${({ theme }) => (theme.name === "dark" ? 1.12 : 0.93)});
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.accent};
    outline-offset: 2px;
  }
`;

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  li {
    padding: 4px 10px;
    border-radius: 7px;
    font-size: 12.5px;
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

export const Empty = styled.p`
  padding: 60px 20px;
  text-align: center;
  color: ${({ theme }) => theme.text2};
`;
