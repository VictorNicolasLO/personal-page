import React from "react";
import styled, { css, keyframes } from "styled-components";

const load = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`;

const sizes = {
  large: css`
    padding: ${({ theme }) => `${theme.space[5]} ${theme.space[7]}`};
    font-size: clamp(1.15rem, 1.05rem + 0.5vw, 1.5rem);
  `,
  medium: css`
    padding: ${({ theme }) => `${theme.space[4]} ${theme.space[7]}`};
    font-size: ${({ theme }) => theme.step.body};
  `,
};

const colors = {
  primary: css`
    background: ${({ theme }) => theme.color.white};
    color: ${({ theme }) => theme.color.ink};
  `,
  secondary: css`
    background: ${({ theme }) => theme.color.text};
    color: ${({ theme }) => theme.color.paper};
  `,
};

const Root = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.25rem; /* comfortable touch target */
  border: 0;
  border-radius: ${({ theme }) => theme.radius.pill};
  box-shadow: ${({ theme }) => theme.shadow.button};
  font-weight: 400;
  letter-spacing: 0.16em;
  line-height: 1.2;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  user-select: none;
  transition: 0.3s;
  ${({ $size }) => sizes[$size]}
  ${({ $color }) => colors[$color]}

  &:hover:not([aria-disabled="true"]) { box-shadow: ${({ theme }) => theme.shadow.buttonHover}; }
  &:active:not([aria-disabled="true"]) { box-shadow: 0 3px 10px #00000039; transform: scale(0.97); }
  &[aria-disabled="true"] { cursor: progress; }
`;

// Keeps the label's width while loading, so the button does not jump.
const Label = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  visibility: ${({ $hidden }) => ($hidden ? "hidden" : "visible")};
`;

const Bar = styled.span`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 5rem;
  height: 4px;
  margin: -2px 0 0 -2.5rem;
  overflow: hidden;
  border-radius: 2px;
  background: currentColor;
  opacity: 0.9;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    width: 40%;
    background: ${({ theme }) => theme.color.paper};
    mix-blend-mode: difference;
    animation: ${load} 1s ease-in-out infinite;
  }
`;

// A real <button> by default; pass as="a" href="#x" for in-page links.
function Button({ color = "primary", size = "medium", label, loading, disable, onClick, ...rest }) {
  const blocked = loading || disable;
  return (
    <Root
      $color={color}
      $size={size}
      aria-busy={loading || undefined}
      aria-disabled={blocked || undefined}
      onClick={blocked ? (e) => e.preventDefault() : onClick}
      {...rest}
    >
      <Label $hidden={loading}>{label}</Label>
      {loading && <Bar aria-hidden="true" />}
    </Root>
  );
}

export default Button;
