import styled from "styled-components";

const DOT = "3rem";

// Top and bottom padding are identical (dot + one gap) so the line is framed symmetrically.
// Below 40em the timeline is a single column and the line/dots are hidden, as before.
export const TimeLineContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: ${({ theme }) => theme.layout.narrow};
  margin-inline: auto;

  ${({ theme }) => theme.media.sm} {
    padding-block: calc(${DOT} + ${({ theme }) => theme.space[6]});
  }
`;

export const EventList = styled.ol`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[7]};

  ${({ theme }) => theme.media.sm} {
    gap: ${({ theme }) => theme.space[6]};
  }
`;

// The line stops one small gap short of the end dots instead of running behind them.
export const VerticalLine = styled.div`
  display: none;

  ${({ theme }) => theme.media.sm} {
    display: block;
    position: absolute;
    top: calc(${DOT} + ${({ theme }) => theme.space[2]});
    bottom: calc(${DOT} + ${({ theme }) => theme.space[2]});
    left: 50%;
    width: 2px;
    transform: translateX(-50%);
    background: ${({ theme }) => theme.color.line};
  }
`;

const Dot = styled.div`
  display: none;

  ${({ theme }) => theme.media.sm} {
    display: block;
    position: absolute;
    left: 50%;
    width: ${DOT};
    height: ${DOT};
    transform: translateX(-50%);
    border-radius: 50%;
    background: ${({ theme }) => theme.color.white};
    box-shadow: ${({ theme }) => theme.shadow.card};
  }
`;

export const TopDot = styled(Dot)`
  top: 0;
`;

export const BottomDot = styled(Dot)`
  bottom: 0;
`;
