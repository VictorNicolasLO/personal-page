import styled, { css, keyframes } from "styled-components";
import { pulse } from "../styled";
import Typography from "../../typography";
import { createAnimationScrolleableComponent, EASE_OUT_CIRC } from "../../animation";

// Mobile: one column beside the line. 40em+: two equal columns separated by a gutter that is
// centred on the timeline line; each role takes one column and alternates sides.
const Base = styled.div`
  display: grid;
  position: relative;
  grid-template-areas: "info";
  align-items: start;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas: "info .";
    column-gap: ${({ theme }) => theme.space[8]};
  }

  /* Alternate sides: even events go on the right. */
  ${({ theme }) => theme.media.sm} {
    &:nth-child(even) {
      grid-template-areas: ". info";
    }
  }
`;

export const EventContainer = createAnimationScrolleableComponent({
  component: Base,
  easing: EASE_OUT_CIRC,
  duration: 1,
  keyframes: `
  from{
    opacity:0;
    transform:translateY(100px);
  }
  to{
    opacity:1;
    transform:translateY(0);
  }
  `,
});

// A small dot on the line for every role: filled with a soft glow for the newest, hollow for the
// rest. Phones: on the left-hand line. 40em+: on the centre line, level with the title.
export const EventDot = styled.span`
  position: absolute;
  z-index: 1;
  top: 0.1rem;
  left: calc(${({ theme }) => theme.space[6]} * -1);
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: ${({ $latest, theme }) => ($latest ? theme.color.text : theme.color.paper)};
  border: 3px solid ${({ theme }) => theme.color.text};

  > i {
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.text};
    animation: ${pulse} 2.4s ease-out infinite;
  }

  > i:nth-child(2) {
    animation-delay: 1.2s;
  }

  ${({ theme }) => theme.media.sm} {
    top: 0.1rem;
    left: 50%;
    margin-left: -0.5rem;
  }
`;

// Technologies sit right under the title as a small caption (the negative margin tucks it up
// against the title, cancelling part of the column gap).
export const TechLine = styled.span`
  display: block;
  margin-top: -${({ theme }) => theme.space[2]};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: ${({ theme }) => theme.step.caption};
  font-weight: 600;
  letter-spacing: 0.08em;
  line-height: 1.6;
  text-transform: uppercase;

  /* The dot belongs to the item before it, so a wrapped line never starts with one. */
  span {
    display: inline-block;
    white-space: nowrap;
  }

  span:not(:last-child)::after {
    content: "·";
    margin: 0 0.6em;
  }
`;

export const MoreButton = styled.button`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: ${({ theme }) => theme.space[2]};
  padding: ${({ theme }) => `${theme.space[2]} ${theme.space[4]}`};
  border: 2px solid ${({ theme }) => theme.color.text};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: transparent;
  color: ${({ theme }) => theme.color.text};
  font-size: ${({ theme }) => theme.step.caption};
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;

  &:hover {
    background: ${({ theme }) => theme.color.text};
    color: ${({ theme }) => theme.color.paper};
  }
`;

export const Info = styled.div`
  grid-area: info;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[3]};
  min-width: 0;
  text-align: left;
`;

// One white card per line; all the same width so the column edges line up.
export const Highlights = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};

  li {
    padding: ${({ theme }) => theme.space[3]};
    background: ${({ theme }) => theme.color.card};
    border-radius: ${({ theme }) => theme.radius.sm};
    box-shadow: ${({ theme }) => theme.shadow.card};
    color: ${({ theme }) => theme.color.textMuted};
    font-size: ${({ theme }) => theme.step.caption};
    line-height: 1.5;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  /* The first line of every role is the one to read: larger, heavier, full contrast. */
  &:not([data-more]) li:first-child {
    padding: ${({ theme }) => theme.space[4]} ${({ theme }) => theme.space[3]};
    color: ${({ theme }) => theme.color.cardText};
    font-size: ${({ theme }) => theme.step.body};
    font-weight: 700;
    line-height: 1.4;
  }

  /* Quiet lift on hover; only where hover exists and motion is welcome. */
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    li:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 18px rgba(3, 7, 18, 0.18), 0 2px 4px rgba(3, 7, 18, 0.1);
    }
  }
`;

const fade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

// The hidden lines open by animating the row height (0fr -> 1fr) over 0.6 s while the cards fade in
// one after another (0.16 s apart, no movement). Closing is quicker (0.4 s) and everything leaves
// together. Margins and padding go to zero while closed so nothing is left showing.
export const Extra = styled.div`
  --t: ${({ $open }) => ($open ? "0.6s" : "0.4s")};
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? "1fr" : "0fr")};
  margin-top: ${({ $open, theme }) => ($open ? `-${theme.space[1]}` : "0")};
  margin-bottom: ${({ $open, theme }) => ($open ? "0" : `-${theme.space[3]}`)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition: grid-template-rows var(--t) ${EASE}, margin var(--t) ${EASE},
    visibility 0s linear ${({ $open }) => ($open ? "0s" : "0.4s")};

  > div {
    min-height: 0;
    overflow: hidden;
    /* room for the cards' shadow and hover lift, which overflow:hidden would clip */
    margin: ${({ $open }) => ($open ? "-4px" : "0")};
    padding: ${({ $open }) => ($open ? "4px 4px 14px" : "0")};
    transition: margin var(--t) ${EASE}, padding var(--t) ${EASE};
  }

  ${({ $open }) =>
    $open &&
    css`
      li {
        animation: ${fade} 0.6s ${EASE} backwards;
      }
      li:nth-child(2) { animation-delay: 0.16s; }
      li:nth-child(3) { animation-delay: 0.32s; }
      li:nth-child(4) { animation-delay: 0.48s; }
      li:nth-child(5) { animation-delay: 0.64s; }
    `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    > div { transition: none; }
    li { animation: none; }
  }
`;

// The date is a small uppercase label above the title, so the two never read as the same thing:
// different size, case and weight.
export const DateEyebrow = styled.div`
  margin-bottom: -${({ theme }) => theme.space[2]};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: ${({ theme }) => theme.step.caption};
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.5;
  text-transform: uppercase;
  font-variant-numeric: tabular-nums;
`;

export const Title = styled(Typography)`
  font-weight: 800;
  line-height: 1.25;
`;
