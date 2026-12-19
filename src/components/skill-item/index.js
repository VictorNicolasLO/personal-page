import React from "react";
import styled from "styled-components";

const Item = styled.figure`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  width: 100%;
`;

// A real <img> (not a CSS background) so the browser can lazy-load it: tiles far below the fold
// are only fetched when you scroll near them, and never compete with the hero photo.
const Tile = styled.div`
  aspect-ratio: 1;
  width: 100%;
  background: ${({ theme }) => theme.color.white};

  img {
    width: 100%;
    height: 100%;
    object-fit: ${({ $fit }) => ($fit === "contain" ? "contain" : "cover")};
  }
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
      <Tile $fit={backgroundSize} aria-hidden="true">
        <img src={src} alt="" width="160" height="160" loading="lazy" decoding="async" />
      </Tile>
      <Name>{title}</Name>
    </Item>
  );
}

export default SkillItem;
