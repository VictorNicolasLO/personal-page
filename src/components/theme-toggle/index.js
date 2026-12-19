import React, { useEffect, useState } from "react";
import styled from "styled-components";

const KEY = "theme";
const query = () => window.matchMedia("(prefers-color-scheme: dark)");
const current = () => document.documentElement.dataset.theme || (query().matches ? "dark" : "light");

const Button = styled.button`
  position: fixed;
  z-index: 20;
  top: ${({ theme }) => theme.space[5]};
  right: ${({ theme }) => theme.space[5]};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.white};
  color: ${({ theme }) => theme.color.ink};
  box-shadow: ${({ theme }) => theme.shadow.button};
  cursor: pointer;
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.buttonHover};
  }
`;

// Light / dark switch. The choice is saved; until it is used the page follows the system.
function ThemeToggle() {
  const [mode, setMode] = useState("light");

  useEffect(() => {
    setMode(current());
    const media = query();
    const onChange = () => setMode(current());
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = current() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {
      /* private mode: the choice just lasts for this visit */
    }
    setMode(next);
  };

  const toDark = mode === "light";
  return (
    <Button type="button" onClick={toggle} aria-label={toDark ? "Switch to dark mode" : "Switch to light mode"}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {toDark ? (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
    </Button>
  );
}

export default ThemeToggle;
