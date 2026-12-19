import React from "react";
import { EventContainer, Info, Highlights, DateLabel, LatestTag } from "./styled";
import Typography from "../../typography";
import { formatMonth } from "../../../content/experience";

function Event({ title, start, end, highlights, latest }) {
  return (
    <EventContainer as="li">
      <Info>
        <Typography variant="h4" color="textMuted">
          {title}
        </Typography>
        <Highlights>
          {highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </Highlights>
      </Info>
      <DateLabel>
        {latest && <LatestTag>Latest</LatestTag>}
        <time dateTime={start}>{formatMonth(start)}</time>
        {" - "}
        {end ? <time dateTime={end}>{formatMonth(end)}</time> : "Present"}
      </DateLabel>
    </EventContainer>
  );
}

export default Event;
