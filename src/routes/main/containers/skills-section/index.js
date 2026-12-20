import React from "react";
import styled from "styled-components";
import { Section, Container, Stack } from "../../../../components/layout";
import SectionHeading from "../../../../components/section-heading";
import Typography from "../../../../components/typography";
import SkillItem from "../../../../components/skill-item";
import { ShowScrollable } from "../../../../components/animation";
import { SkillsAI, SkillsBackend, SkillsFrontend, SkillsDevops } from "./const";

const groups = [
  { title: "AI tools", items: SkillsAI },
  { title: "Backend", items: SkillsBackend },
  { title: "Frontend", items: SkillsFrontend },
  { title: "DevOps", items: SkillsDevops },
];

// Every tile has exactly the same size in every group (sized for the widest group, six across),
// with equal gaps, and each row is centred. The column count follows the number of items so a row
// is never left with a lone tile: 4 -> 2x2 on phones, 5 and 6 -> three across.
const Group = styled(Stack)`
  container-type: inline-size;
`;

const Tiles = styled.div`
  --gap: ${({ theme }) => theme.space[4]};
  --tile: min(9.375rem, calc((100cqw - 2 * var(--gap)) / 3));
  --cols-phone: ${({ $count }) => ($count % 3 === 1 ? 2 : 3)};
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--gap);
  /* Wraps into rows of --cols-phone; a short last row stays centred instead of hugging the left. */
  max-width: calc(var(--cols-phone) * var(--tile) + (var(--cols-phone) - 1) * var(--gap));
  margin-inline: auto;

  > * {
    flex: none;
    width: var(--tile);
  }

  ${({ theme }) => theme.media.sm} {
    --gap: ${({ theme }) => theme.space[5]};
    --tile: min(9.375rem, calc((100cqw - 5 * var(--gap)) / 6));
    max-width: none;
  }
`;

function SkillsSection() {
  return (
    <Section id="skills" aria-labelledby="skills-title" $tone="dark" $edge>
      <Container>
        <Stack $align="center" $gap={7} $fill>
          <ShowScrollable>
            <SectionHeading id="skills-title" title="Skills" />
          </ShowScrollable>
          {groups.map(({ title, items }) => (
            <Group key={title} $align="center" $gap={5} $fill>
              <Typography variant="h3" color="onDark">
                {title}
              </Typography>
              <Tiles $count={items.length}>
                {items.map((item) => (
                  <SkillItem {...item} key={item.title} />
                ))}
              </Tiles>
            </Group>
          ))}
        </Stack>
      </Container>
    </Section>
  );
}

export default SkillsSection;
