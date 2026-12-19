import React from "react";
import { TimeLineContainer, VerticalLine, TopDot, BottomDot, EventList } from "./styled";
import Event from "./event";

// events[0] is the newest. Cards alternate left/right of the centre line; the date always sits
// on the opposite side, next to the line, so both halves mirror each other.
function TimeLine({ events }) {
  return (
    <TimeLineContainer>
      <VerticalLine aria-hidden="true" />
      <TopDot aria-hidden="true" />
      <BottomDot aria-hidden="true" />
      <EventList>
        {events.map((item) => (
          <Event {...item} key={item.id} />
        ))}
      </EventList>
    </TimeLineContainer>
  );
}

export default TimeLine;
