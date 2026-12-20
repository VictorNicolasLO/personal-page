import React, { useMemo, useState } from "react";
import styled, { keyframes } from "styled-components";
import useIsIntersectingByObserver from "../../hooks/use-is-intersecting-by-observer";

// Things that scroll into view together cascade: each one that starts within 200 ms of the previous
// waits 0.12 s longer than it.
let lastStart = 0;
let streak = 0;
const nextStagger = () => {
  const now = performance.now();
  streak = now - lastStart > 200 ? 0 : streak + 1;
  lastStart = now;
  return streak * 0.12;
};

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
    const stagger = useMemo(() => (isIntersecting ? nextStagger() : 0), [isIntersecting]);

    return (
      <AnnimatedComponent
        {...props}
        animationDelay={(props.animationDelay || 0) + stagger}
        enableAnimation={isIntersecting}
        ref={setElement}
      />
    );
  };
  return AnimatedComponentWrapper;
};

export const EASE_OUT_CIRC = "cubic-bezier(0,1.02,.5,1)";

// Slides content up the first time it scrolls into view (used for section headings).
export const ShowScrollable = createAnimationScrolleableComponent({
  easing: EASE_OUT_CIRC,
  duration: 1,
  keyframes: `
  from{
    opacity:0;
    transform:translateY(100px)
  }
  to{
    opacity:1;
    transform:translateY(0)
  }
  `,
});
