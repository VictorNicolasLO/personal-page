import React from "react";
import styled, { css } from "styled-components";

// Same look as before (light, airy headings; wide-tracked section titles) but with valid CSS,
// a fluid scale, real line-heights and semantic tags.
const variants = {
  h1: {
    tag: "h1",
    css: css`
      font-size: ${({ theme }) => theme.step.h1};
      font-weight: 400;
      line-height: 1.15;
      letter-spacing: -0.005em;
    `,
  },
  h2: {
    tag: "h2",
    css: css`
      font-size: ${({ theme }) => theme.step.h2};
      font-weight: 300;
      line-height: 1.2;
      letter-spacing: 0.12em;
    `,
  },
  h3: {
    tag: "h3",
    css: css`
      font-size: ${({ theme }) => theme.step.h3};
      font-weight: 300;
      line-height: 1.25;
      letter-spacing: 0.01em;
    `,
  },
  h4: {
    tag: "h4",
    css: css`
      font-size: ${({ theme }) => theme.step.h4};
      font-weight: 400;
      line-height: 1.3;
    `,
  },
  lead: {
    tag: "p",
    css: css`
      font-size: ${({ theme }) => theme.step.lead};
      font-weight: 300;
      line-height: 1.7;
      max-width: ${({ theme }) => theme.layout.prose};
    `,
  },
  body: {
    tag: "p",
    css: css`
      font-size: ${({ theme }) => theme.step.body};
      font-weight: 400;
      line-height: 1.6;
      max-width: ${({ theme }) => theme.layout.prose};
    `,
  },
  caption: {
    tag: "span",
    css: css`
      font-size: ${({ theme }) => theme.step.caption};
      font-weight: 400;
      line-height: 1.5;
    `,
  },
};

const Root = styled.span`
  ${({ $variant }) => variants[$variant].css}
  ${({ $color, theme }) => ($color ? `color: ${theme.color[$color] || $color};` : "")}
`;

function Typography({ variant = "body", as, color, children, ...rest }) {
  return (
    <Root as={as || variants[variant].tag} $variant={variant} $color={color} {...rest}>
      {children}
    </Root>
  );
}

export default Typography;
