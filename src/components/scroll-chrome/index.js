import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const Rail = styled.div`
  position: fixed;
  z-index: 20;
  inset: 0 0 auto 0;
  height: 4px;
  pointer-events: none;
`;

const Fill = styled.div`
  height: 100%;
  background: ${({ theme }) => theme.color.white};
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
  transform-origin: left;
  transform: scaleX(0);
`;

const Top = styled.button`
  position: fixed;
  z-index: 20;
  right: ${({ theme }) => theme.space[5]};
  bottom: ${({ theme }) => theme.space[5]};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.25rem;
  height: 3.25rem;
  border: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.white};
  color: ${({ theme }) => theme.color.ink};
  box-shadow: ${({ theme }) => theme.shadow.button};
  cursor: pointer;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  visibility: ${({ $show }) => ($show ? "visible" : "hidden")};
  transform: translateY(${({ $show }) => ($show ? 0 : "0.5rem")});
  transition: opacity 0.25s, transform 0.25s, visibility 0.25s, box-shadow 0.3s;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.buttonHover};
  }
`;

// A thin reading-progress bar plus a back-to-top button that appears after the hero.
// The bar is written straight to the DOM (no re-render per scroll event).
function ScrollChrome() {
  const fill = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${ratio})`;
      setShow(window.scrollY > window.innerHeight * 0.8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Rail aria-hidden="true">
        <Fill ref={fill} />
      </Rail>
      <Top
        type="button"
        $show={show}
        tabIndex={show ? 0 : -1}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 14l6-6 6 6" />
        </svg>
      </Top>
    </>
  );
}

export default ScrollChrome;
