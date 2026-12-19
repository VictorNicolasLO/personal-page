import { useState } from "react";

// State + validation for one controlled field. `input` spreads straight onto <TextField>.
function useTextField(validation, errorMessage) {
  const [text, setText] = useState("");
  const [error, setError] = useState(undefined);

  function onChange(event) {
    setText(event.target.value);
    if (error) setError(undefined);
  }

  function validate() {
    const valid = validation(text);
    setError(valid ? undefined : errorMessage);
    return valid;
  }

  return {
    input: { error, onChange, value: text },
    validate,
    text,
    clear: () => setText(""),
  };
}

export default useTextField;
