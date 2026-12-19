import React, { useState } from "react";
import styled from "styled-components";
import { hasShell } from "../../utils/shell";
import useIsIntersectingByObserver from "../../hooks/use-is-intersecting-by-observer";

// The only entrance animation on the page: fade in while moving up 24px, one easing, one duration.
// Everything that scrolls into view (and the hero on load) uses it, so the motion feels the same everywhere.
const Root = styled.div`
  opacity: ${({ $shown }) => ($shown ? 1 : 0)};
  transform: translateY(${({ $shown }) => ($shown ? "0" : "1.5rem")});
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${({ $delay }) => $delay}s,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${({ $delay }) => $delay}s;
  will-change: opacity, transform;
`;

const OBSERVER_OPTIONS = { threshold: 0.15, rootMargin: "0px 0px -5% 0px" };
const HOOK_OPTIONS = { keepTrue: true };

// `delay` (seconds) staggers siblings. Works with styled(Reveal) and `as`.
// `instant` shows the content at once (used by the hero when the static first screen is already up).
function Reveal({ delay = 0, instant = false, ...rest }) {
  const [element, setElement] = useState(null);
  const shown = useIsIntersectingByObserver(element, OBSERVER_OPTIONS, HOOK_OPTIONS);
  return <Root {...rest} ref={setElement} $shown={shown || (instant && hasShell)} $delay={delay} />;
}

export default Reveal;
