import React, { useId, useState } from "react";
import { TimeLineContainer, VerticalLine, TopDot, BottomDot, EventList, Toggle } from "./styled";
import Event from "./event";
import Button from "../button";

const VISIBLE = 4;

// events[0] is the newest. Cards alternate left/right of the centre line; the date always sits
// on the opposite side, next to the line, so both halves mirror each other.
// Only the most recent roles show at first; the rest sit behind one button.
function TimeLine({ events }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const collapsible = events.length > VISIBLE;
  const shown = expanded || !collapsible ? events : events.slice(0, VISIBLE);

  return (
    <TimeLineContainer>
      <VerticalLine aria-hidden="true" />
      <TopDot aria-hidden="true">
        <i />
        <i />
      </TopDot>
      <BottomDot aria-hidden="true" />
      <EventList id={listId}>
        {shown.map((item) => (
          <Event {...item} key={item.id} />
        ))}
      </EventList>
      {collapsible && (
        <Toggle>
          <Button
            type="button"
            color="secondary"
            label={expanded ? "Show less" : "Earlier experience"}
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((open) => !open)}
          />
        </Toggle>
      )}
    </TimeLineContainer>
  );
}

export default TimeLine;
