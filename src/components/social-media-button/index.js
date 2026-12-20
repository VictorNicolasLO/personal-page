import React from "react";
import styled from "styled-components";

// The official mark as a vector (paths from Simple Icons, in src/assets/social-paths.json),
// so it stays sharp at any pixel density. The same markup is used by the static first screen
// (scripts/inject-shell.js).
const Link = styled.a`
  display: grid;
  place-items: center;
  width: 3.125rem;
  height: 3.125rem;
  color: #fff;
  transition: transform 0.25s cubic-bezier(0, 1.02, 0.5, 1), opacity 0.2s;

  &:hover { transform: translateY(-3px) scale(1.1); }
  svg { width: 68%; height: 68%; fill: currentColor; }
`;

// The icon is decorative; the accessible name comes from `label`.
function SocialediaButton({ path, href, label }) {
  return (
    <Link href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={path} />
      </svg>
    </Link>
  );
}

export default SocialediaButton;
