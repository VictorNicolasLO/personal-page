import React from "react";
import styled from "styled-components";

const Link = styled.a`
  display: block;
  width: 3.125rem;
  height: 3.125rem;
  overflow: hidden;
  border-radius: 50%;
  transition: transform 0.2s;

  &:hover { transform: scale(1.08); }
  img { width: 100%; height: 100%; }
`;

// The icon image is decorative; the accessible name comes from `label`.
function SocialediaButton({ src, href, label }) {
  return (
    <Link href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
      <img src={src} alt="" width="50" height="50" />
    </Link>
  );
}

export default SocialediaButton;
