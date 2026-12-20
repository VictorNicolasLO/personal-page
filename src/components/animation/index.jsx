import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import useIsIntersectingByObserver from "../../hooks/use-is-intersecting-by-observer";

const OBSERVER_OPTIONS = { threshold: 0.25 };
const HOOK_OPTIONS = { keepTrue: true };
export const createAnimationComponent = ({
  keyframes: keyframesAnimation,
  component,
  easing: defaultEasing,
  duration: defaultDuration,
  extraCss,
}) => (component ? styled(component) : styled.div)`
  opacity: 0;
  animation: ${keyframes`${keyframesAnimation}`} ${({ animationDuration }) =>
    animationDuration || defaultDuration || 0}s;
  animation-delay: ${({ animationDelay }) => animationDelay || 0}s;
  animation-fill-mode: forwards;
  ${({ animationEasing }) =>
    animationEasing || defaultEasing
      ? `animation-timing-function: ${animationEasing || defaultEasing};`
      : ""};
  ${extraCss}
`;

export const createAnimationScrolleableComponent = ({
  keyframes: keyframesAnimation,
  component,
  easing: defaultEasing,
  duration: defaultDuration,
  extraCss,
}) => {
  const animationKeyframes = keyframes`${keyframesAnimation}`;
  const AnnimatedComponent = (component ? styled(component) : styled.div)`
  opacity: 0;
  animation: ${({ enableAnimation }) =>
      enableAnimation ? animationKeyframes : ""} ${({ animationDuration }) =>
        animationDuration || defaultDuration || 0}s;
  animation-delay: ${({ animationDelay }) => animationDelay || 0}s;
  animation-fill-mode: forwards;
  ${({ animationEasing }) =>
      animationEasing || defaultEasing
        ? `animation-timing-function: ${animationEasing || defaultEasing};`
        : ""};
  ${extraCss}
`;
  const AnimatedComponentWrapper = (props) => {
    const [element, setElement] = useState(null);
    const isIntersecting = useIsIntersectingByObserver(element, OBSERVER_OPTIONS, HOOK_OPTIONS);

    return (
      <AnnimatedComponent
        {...props}
        enableAnimation={isIntersecting}
        ref={setElement}
      />
    );
  };
  return AnimatedComponentWrapper;
};

export const EASE_OUT_CIRC = "cubic-bezier(0,1.02,.5,1)";

// Scroll reveals: a softer ease-out than the hero's, so the rise is visible instead of snapping into place.
export const EASE_SCROLL = "cubic-bezier(0.25, 0.6, 0.3, 1)";

// Slides content up the first time it scrolls into view (used for section headings).
export const ShowScrollable = createAnimationScrolleableComponent({
  easing: EASE_SCROLL,
  duration: 1.1,
  keyframes: `
  from{
    opacity:0;
    transform:translateY(80px)
  }
  to{
    opacity:1;
    transform:translateY(0)
  }
  `,
});
