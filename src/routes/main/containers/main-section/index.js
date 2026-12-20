import React, { useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { Section, Container, Stack, Cluster } from "../../../../components/layout";
import Typography from "../../../../components/typography";
import SocialediaButton from "../../../../components/social-media-button";
import Button from "../../../../components/button";
import { AnimationBottomToUp } from "../../../../components/animations";
import { hasShell } from "../../../../utils/shell";
import placeholders from "../../../../assets/hero/placeholders.json";
import { profile } from "../../../../content/profile";
import linkedinLogo from "../../../../assets/images/linkedin-logo.png";
import githubLogo from "../../../../assets/images/github-logo.png";
import bg800avif from "../../../../assets/hero/landscape-800.avif";
import bg1600avif from "../../../../assets/hero/landscape-1600.avif";
import bg800webp from "../../../../assets/hero/landscape-800.webp";
import bg1600webp from "../../../../assets/hero/landscape-1600.webp";
import bg800jpg from "../../../../assets/hero/landscape-800.jpg";
import bg1600jpg from "../../../../assets/hero/landscape-1600.jpg";
import me288avif from "../../../../assets/hero/profile-288.avif";
import me576avif from "../../../../assets/hero/profile-576.avif";
import me288webp from "../../../../assets/hero/profile-288.webp";
import me576webp from "../../../../assets/hero/profile-576.webp";
import me288jpg from "../../../../assets/hero/profile-288.jpg";
import me576jpg from "../../../../assets/hero/profile-576.jpg";

const nudge = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(0.5rem); }
`;

const EASE_OUT_CIRC = "cubic-bezier(0,1.02,.5,1)";
const ANIMATION_TIME = 0.9;
const DELAY_FACTOR = 0.1;

const showLine = keyframes`
  from { opacity: 0; transform: scaleX(0); }
  to { opacity: 1; transform: scaleX(1); }
`;

// The photo stays put while the page scrolls over it (the original "fixed" look). A fixed <img>
// inside a clipped box does this without background-attachment, which jumps on mobile browsers.
// A tiny blurred copy of the photo is the background until the real one has loaded, then the
// photo fades in over it (no sudden pop-in).
const fadeIn = css`
  opacity: 0;
  transition: opacity 0.6s ease;

  &[data-loaded] {
    opacity: 1;
  }
`;

const markLoaded = (el) => {
  if (el && el.complete && el.naturalWidth) el.dataset.loaded = "";
};

const Backdrop = styled.picture`
  position: absolute;
  inset: 0;
  clip-path: inset(0);
  background: url("${placeholders.landscape}") center / cover;

  img {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    ${fadeIn}
  }
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
`;

const Content = styled(Container)`
  position: relative;
`;

const Portrait = styled.picture`
  width: 12.5rem;
  height: 12.5rem;
  overflow: hidden;
  border-radius: 50%;
  background: url("${placeholders.portrait}") center / cover;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(10%);
    ${fadeIn}
  }
`;

// Reads "A · B · C" on wide screens and wraps cleanly on phones.
const Tagline = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.space[1]} ${({ theme }) => theme.space[4]};
  color: ${({ theme }) => theme.color.onDarkMuted};
  font-size: ${({ theme }) => theme.step.body};
  letter-spacing: 0.06em;

  li + li::before {
    content: "·";
    margin-right: ${({ theme }) => theme.space[4]};
  }
`;

// Same width as the name so the rule frames the title symmetrically.
const Line = styled.div`
  width: 100%;
  max-width: 37.5rem;
  height: 2px;
  background: ${({ theme }) => theme.color.white};
  transform-origin: center;
  opacity: 0;
  /* With the static first screen the line has been drawing since the page started. */
  animation: ${showLine} 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${hasShell ? 0.7 - performance.now() / 1000 : 0.7}s forwards;
`;

// Extra room at the bottom so the scroll cue never touches the content or the next band's edge.
const Hero = styled(Section)`
  padding-bottom: calc(${({ theme }) => theme.layout.sectionSpace} + ${({ theme }) => theme.space[7]});
  overflow-x: clip;
`;

const ScrollCue = styled.a`
  position: absolute;
  z-index: 2;
  left: 50%;
  bottom: ${({ theme }) => theme.space[8]};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-left: -1.375rem;
  color: ${({ theme }) => theme.color.onDark};

  svg {
    animation: ${nudge} 1.1s ease-in-out infinite alternate;
  }
`;

function MainSection() {
  // With the static first screen the same animation has been playing since the page started;
  // starting these "late" by that long makes the hand-over continue the motion.
  const [elapsed] = useState(() => (hasShell ? performance.now() / 1000 : 0));

  return (
    <Hero id="top" $tone="dark">
      <Backdrop>
        <source type="image/avif" srcSet={`${bg800avif} 800w, ${bg1600avif} 1600w`} sizes="100vw" />
        <source type="image/webp" srcSet={`${bg800webp} 800w, ${bg1600webp} 1600w`} sizes="100vw" />
        <img
          src={bg1600jpg}
          srcSet={`${bg800jpg} 800w, ${bg1600jpg} 1600w`}
          sizes="100vw"
          alt=""
          width="1600"
          height="1027"
          decoding="async"
          fetchPriority="high"
          ref={markLoaded}
          onLoad={(e) => (e.currentTarget.dataset.loaded = "")}
        />
      </Backdrop>
      <Scrim />
      <Content $size="narrow">
        <Stack $align="center" $gap={7} $fill>
          <Stack $align="center" $gap={5} $fill>
            <AnimationBottomToUp animationEasing={EASE_OUT_CIRC} time={ANIMATION_TIME} delay={0 - elapsed}>
              <Portrait>
                <source type="image/avif" srcSet={`${me288avif} 288w, ${me576avif} 576w`} sizes="200px" />
                <source type="image/webp" srcSet={`${me288webp} 288w, ${me576webp} 576w`} sizes="200px" />
                <img
                  src={me576jpg}
                  srcSet={`${me288jpg} 288w, ${me576jpg} 576w`}
                  sizes="200px"
                  alt={`Portrait of ${profile.name}`}
                  width="288"
                  height="288"
                  ref={markLoaded}
                  onLoad={(e) => (e.currentTarget.dataset.loaded = "")}
                />
              </Portrait>
            </AnimationBottomToUp>

            <Stack $align="center" $gap={3} $fill>
              <AnimationBottomToUp animationEasing={EASE_OUT_CIRC} time={ANIMATION_TIME} delay={DELAY_FACTOR - elapsed}>
                <Typography variant="h1" color="onDark">
                  {profile.name}
                </Typography>
              </AnimationBottomToUp>
              <Line />
              <AnimationBottomToUp animationEasing={EASE_OUT_CIRC} time={ANIMATION_TIME} delay={DELAY_FACTOR * 2 - elapsed}>
                <Typography variant="h3" color="onDark" as="p">
                  {profile.role}
                </Typography>
              </AnimationBottomToUp>
              <AnimationBottomToUp animationEasing={EASE_OUT_CIRC} time={ANIMATION_TIME} delay={DELAY_FACTOR * 2.5 - elapsed}>
                <Tagline>
                  {profile.tagline.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </Tagline>
              </AnimationBottomToUp>
            </Stack>

            <AnimationBottomToUp animationEasing={EASE_OUT_CIRC} time={ANIMATION_TIME} delay={DELAY_FACTOR * 3 - elapsed}>
              <Cluster $gap={5}>
                <SocialediaButton href={profile.links.github} src={githubLogo} label="GitHub profile" />
                <SocialediaButton href={profile.links.linkedin} src={linkedinLogo} label="LinkedIn profile" />
              </Cluster>
            </AnimationBottomToUp>
          </Stack>

          <AnimationBottomToUp animationEasing={EASE_OUT_CIRC} time={ANIMATION_TIME} delay={DELAY_FACTOR * 4 - elapsed}>
            <Button as="a" href="#contact" label="Let's talk!" size="large" color="primary" />
          </AnimationBottomToUp>
        </Stack>
      </Content>
      <ScrollCue href="#experience" aria-label="Scroll to work experience">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 10l8 8 8-8" />
        </svg>
      </ScrollCue>
    </Hero>
  );
}

export default MainSection;
