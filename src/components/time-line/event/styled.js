import styled from "styled-components";
import Reveal from "../../reveal";

// Mobile: date above the card. 40em+: two equal columns separated by a gutter that is centred on
// the timeline line, so the card and the date are always the same distance from it.
export const EventContainer = styled(Reveal)`
  display: grid;
  grid-template-areas: "date" "info";
  row-gap: ${({ theme }) => theme.space[3]};
  align-items: center;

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
    color: ${({ theme }) => theme.color.cardText};
    font-size: ${({ theme }) => theme.step.caption};
    line-height: 1.5;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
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
`;
