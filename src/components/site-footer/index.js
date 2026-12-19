import React from "react";
import styled from "styled-components";
import ThemeToggle from "../theme-toggle";
import { profile } from "../../content/profile";

// Centered on the same axis as the rest of the page; padding comes from the spacing scale.
const Bar = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[3]};
  padding: ${({ theme }) => `${theme.space[5]} ${theme.layout.gutter}`};
  background: ${({ theme }) => theme.color.ink};
  color: ${({ theme }) => theme.color.onDark};
  text-align: center;

  a {
    font-weight: 700;
    padding: ${({ theme }) => theme.space[2]};
  }
`;

function SiteFooter() {
  return (
    <Bar>
      <ThemeToggle />
      <a href={profile.links.repo}>Check this Project in my repo!</a>
    </Bar>
  );
}

export default SiteFooter;
