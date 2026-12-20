import React, { useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { hasShell } from "../../utils/shell";
import useIsIntersectingByObserver from "../../hooks/use-is-intersecting-by-observer";

// The only entrance animation on the page: fade in while moving up 24px, one easing, one duration.
// Everything that scrolls into view (and the hero on load) uses it, so the motion feels the same everywhere.
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const revealUp = keyframes`
  from { opacity: 0; transform: translateY(1.5rem); }
  to { opacity: 1; transform: none; }
`;

const Root = styled.div`
  will-change: opacity, transform;

  ${({ $resume, $delay }) =>
    $resume !== null
      ? // Hero with the static first screen: the same animation the static copy is already playing,
        // started "late" by the time that has passed, so the swap continues the motion seamlessly.
        css`
          animation: ${revealUp} 0.7s ${EASE} both;
          animation-delay: ${$delay - $resume}s;
        `
      : css`
          opacity: ${({ $shown }) => ($shown ? 1 : 0)};
          transform: translateY(${({ $shown }) => ($shown ? "0" : "1.5rem")});
          transition: opacity 0.7s ${EASE} ${$delay}s, transform 0.7s ${EASE} ${$delay}s;
        `}
`;

const OBSERVER_OPTIONS = { threshold: 0.15, rootMargin: "0px 0px -5% 0px" };
const HOOK_OPTIONS = { keepTrue: true };

// `delay` (seconds) staggers siblings. Works with styled(Reveal) and `as`.
// `instant` shows the content at once (used by the hero when the static first screen is already up).
function Reveal({ delay = 0, instant = false, ...rest }) {
  const [element, setElement] = useState(null);
  const shown = useIsIntersectingByObserver(element, OBSERVER_OPTIONS, HOOK_OPTIONS);
  // Seconds since the page started loading (only for the hero over the static first screen).
  const [resume] = useState(() => (instant && hasShell ? performance.now() / 1000 : null));
  return <Root {...rest} ref={setElement} $shown={shown} $delay={delay} $resume={resume} />;
}

export default Reveal;
