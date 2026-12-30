import { css } from "styled-components";

// Liquid glass look: a thin ivory tint with bright rims where light catches the edges.
// $tint is the hex alpha of the ivory layer; raise it where text needs more contrast.
export const glassSurface = css`
  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.45) 0%,
      rgba(255, 255, 255, 0.05) 45%,
      rgba(255, 255, 255, 0.2) 100%
    ),
    ${({ theme, $tint = "99" }) => theme.card + $tint};
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.6),
    inset 0 -10px 18px -14px ${({ theme }) => theme.primary + "40"},
    0 0 0 1px ${({ theme }) => theme.primary + "12"},
    0 8px 28px ${({ theme }) => theme.primary + "1A"};
  @media (prefers-reduced-transparency: reduce) {
    background: ${({ theme }) => theme.card};
  }
`;

// The same surface, also frosting whatever is behind it.
// backdrop-filter creates a stacking context, so use glassSurface where that matters.
export const glass = css`
  ${glassSurface}
  -webkit-backdrop-filter: blur(14px) saturate(180%);
  backdrop-filter: blur(14px) saturate(180%);
`;
