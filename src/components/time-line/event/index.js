import React, { useId, useState } from "react";
import { EventContainer, Info, Highlights, DateEyebrow, Title, Extra, EventDot, TechLine, MoreButton } from "./styled";
import { formatMonth } from "../../../content/experience";

// Roles with more than three lines show two and tuck the rest behind a button.
const COLLAPSED = 2;
const COLLAPSE_ABOVE = 3;

function Event({ title, start, end, highlights, tech = [], latest }) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const collapsible = highlights.length > COLLAPSE_ABOVE;
  const shown = collapsible ? highlights.slice(0, COLLAPSED) : highlights;
  const extra = collapsible ? highlights.slice(COLLAPSED) : [];
  const hidden = extra.length;

  return (
    <EventContainer as="li">
      <EventDot $latest={latest} aria-hidden="true">
        {latest && (
          <>
            <i />
            <i />
          </>
        )}
      </EventDot>
      <Info>
        <DateEyebrow>
          <time dateTime={start}>{formatMonth(start)}</time>
          {" – "}
          {end ? <time dateTime={end}>{formatMonth(end)}</time> : "Present"}
        </DateEyebrow>
        <Title variant="h4" color="text">
          {title}
        </Title>
        {tech.length > 0 && (
          <TechLine aria-label={`Technologies: ${tech.join(", ")}`}>
            {tech.map((name) => (
              <React.Fragment key={name}>
                <span aria-hidden="true">{name}</span>{" "}
              </React.Fragment>
            ))}
          </TechLine>
        )}
        <Highlights>
          {shown.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </Highlights>
        {collapsible && (
          <Extra id={listId} $open={open} aria-hidden={!open}>
            <div>
              <Highlights data-more>
                {extra.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </Highlights>
            </div>
          </Extra>
        )}
        {collapsible && (
          <MoreButton type="button" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((v) => !v)}>
            {open ? "Show less" : `+${hidden} more`}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 5l4 4 4-4" />
            </svg>
          </MoreButton>
        )}
      </Info>
    </EventContainer>
  );
}

export default Event;
