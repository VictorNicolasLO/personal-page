import styled from "styled-components";
import { pulse } from "../styled";
import { createAnimationScrolleableComponent, EASE_OUT_CIRC } from "../../animation";

// Mobile: date above the card. 40em+: two equal columns separated by a gutter that is centred on
// the timeline line, so the card and the date are always the same distance from it.
const Base = styled.div`
  display: grid;
  position: relative;
  grid-template-areas: "date" "info";
  row-gap: ${({ theme }) => theme.space[3]};
  align-items: start;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas: "info date";
    column-gap: ${({ theme }) => theme.space[8]};
  }

  /* Alternate sides: even events put the card on the right and the date on the left. */
  ${({ theme }) => theme.media.sm} {
    &:nth-child(even) {
      grid-template-areas: "date info";
    }
    &:nth-child(even) .date {
      text-align: right;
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
  top: 0.3rem;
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
    top: 0.5rem;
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
  li:first-child {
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

export const DateLabel = styled.div.attrs({ className: "date" })`
  grid-area: date;
  text-align: left;
  font-size: ${({ theme }) => theme.step.body};
  font-weight: 300;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.color.text};
  padding-inline: ${({ theme }) => theme.space[1]};
  padding-top: ${({ theme }) => theme.space[1]};
`;
