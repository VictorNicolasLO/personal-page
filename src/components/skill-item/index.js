import React from "react";
import styled from "styled-components";

const Tile = styled.div`
  position: relative;
  aspect-ratio: 1;
  width: 100%;
  background: ${({ theme }) => theme.color.white};
  background-image: url("${({ $src }) => $src}");
  background-size: ${({ $fit }) => $fit || "cover"};
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
`;

// Name overlay: shown on hover (as before). On touch screens there is no hover,
// so the name is always visible as a caption strip.
const Name = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.space[2]};
  background: rgba(0, 0, 0, 0.7);
  color: ${({ theme }) => theme.color.onDark};
  font-size: ${({ theme }) => theme.step.h4};
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  opacity: 0;
  transition: opacity 0.2s;

  ${Tile}:hover & {
    opacity: 1;
    backdrop-filter: blur(5px);
  }

  @media (hover: none) {
    inset: auto 0 0 0;
    padding: ${({ theme }) => theme.space[1]};
    font-size: ${({ theme }) => theme.step.caption};
    font-weight: 600;
    opacity: 1;
  }
`;

function SkillItem({ src, title, backgroundSize }) {
  return (
    <Tile $src={src} $fit={backgroundSize} role="img" aria-label={title}>
      <Name aria-hidden="true">{title}</Name>
    </Tile>
  );
}

export default SkillItem;
