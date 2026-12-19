import styled, { css } from "styled-components";

/*
 * Spacing patterns (all values come from theme.space):
 *  - Section:   full-height band, vertical padding = theme.layout.sectionSpace, horizontal = gutter.
 *  - Container: centered column with a max width (`$size="narrow"` for the timeline and form).
 *  - Stack:     vertical flow; the gap between siblings is the only spacing (no child margins).
 *  - Cluster:   wrapping horizontal row with the same gap rule.
 * Everything is centered on one vertical axis, which is what makes the page symmetric.
 */

const tones = {
  dark: css`
    background: ${({ theme }) => theme.color.ink};
    color: ${({ theme }) => theme.color.onDark};
  `,
  light: css`
    background: ${({ theme }) => theme.color.paper};
    color: ${({ theme }) => theme.color.text};
  `,
};

export const Section = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.layout.sectionSpace} ${({ theme }) => theme.layout.gutter};
  ${({ $tone = "light" }) => tones[$tone]}

  /* $edge: a shallow dome of this section's own colour rises into the previous band. */
  ${({ $edge, theme }) =>
    $edge
      ? css`
          &::before {
            content: "";
            position: absolute;
            z-index: 1;
            left: 0;
            right: 0;
            top: calc(${theme.space[7]} * -1 + 1px);
            height: ${theme.space[7]};
            background: inherit;
            border-radius: 50% 50% 0 0 / 100% 100% 0 0;
            pointer-events: none;
          }
        `
      : ""}
`;

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme, $size }) => ($size === "narrow" ? theme.layout.narrow : theme.layout.container)};
  margin-inline: auto;
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${({ $align = "stretch" }) => $align};
  text-align: ${({ $align }) => ($align === "center" ? "center" : "inherit")};
  gap: ${({ theme, $gap = 5 }) => theme.space[$gap]};
  ${({ $fill }) => ($fill ? "width: 100%;" : "")}
`;

export const Cluster = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${({ $justify = "center" }) => $justify};
  gap: ${({ theme, $gap = 5 }) => theme.space[$gap]};
`;
