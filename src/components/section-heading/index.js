import React from "react";
import { Stack } from "../layout";
import Typography from "../typography";

// Centered title block shared by every section: same sizes and the same gap everywhere.
function SectionHeading({ id, title, color, children }) {
  return (
    <Stack $align="center" $gap={3}>
      <Typography variant="h2" id={id} color={color}>
        {title}
      </Typography>
      {children}
    </Stack>
  );
}

export default SectionHeading;
