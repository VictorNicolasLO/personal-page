import React from "react";
import { Section, Container, Stack } from "../../../../components/layout";
import SectionHeading from "../../../../components/section-heading";
import Typography from "../../../../components/typography";
import TimeLine from "../../../../components/time-line";
import Reveal from "../../../../components/reveal";
import { experience } from "../../../../content/experience";
import { profile } from "../../../../content/profile";

function ExperienceSection() {
  return (
    <Section id="experience" aria-labelledby="experience-title" $tone="light" $edge>
      <Container>
        <Stack $align="center" $gap={7} $fill>
          <Reveal>
            <SectionHeading id="experience-title" title="Work experience">
              <Typography variant="lead">{profile.summary}</Typography>
            </SectionHeading>
          </Reveal>
          <TimeLine events={experience} />
        </Stack>
      </Container>
    </Section>
  );
}

export default ExperienceSection;
