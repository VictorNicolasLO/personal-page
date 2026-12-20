import React from "react";
import styled from "styled-components";

// A white disc with the official mark as a vector (paths from Simple Icons, in src/assets/social-paths.json),
// so it stays sharp at any pixel density. The same markup is used by the static first screen
// (scripts/inject-shell.js).
const Link = styled.a`
  display: grid;
  place-items: center;
  width: 3.125rem;
  height: 3.125rem;
  border-radius: 50%;
  background: #fff;
  color: #262626;
  transition: transform 0.2s;

  &:hover { transform: scale(1.08); }
  svg { width: 56%; height: 56%; fill: currentColor; }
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
