import React from "react";
import styled from "styled-components";

const Item = styled.figure`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  width: 100%;
`;

const Tile = styled.div`
  aspect-ratio: 1;
  width: 100%;
  background: ${({ theme }) => theme.color.white};
  background-image: url("${({ $src }) => $src}");
  background-size: ${({ $fit }) => $fit || "cover"};
  background-position: center;
  background-repeat: no-repeat;
`;

// The name is always visible (no hover needed), so touch and keyboard users get it too.
const Name = styled.figcaption`
  color: ${({ theme }) => theme.color.onDark};
  font-size: ${({ theme }) => theme.step.caption};
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
`;

function SkillItem({ src, title, backgroundSize }) {
  return (
    <Item>
      <Tile $src={src} $fit={backgroundSize} aria-hidden="true" />
      <Name>{title}</Name>
    </Item>
  );
}

export default SkillItem;
