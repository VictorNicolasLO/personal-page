import React, { useId } from "react";
import styled from "styled-components";

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
  width: 100%;
  text-align: left;
`;

const Label = styled.label`
  padding-left: ${({ theme }) => theme.space[1]};
  font-size: ${({ theme }) => theme.step.body};
  font-weight: 500;
`;

const control = `
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid var(--field-border);
  border-radius: 5px;
  background: var(--card);
  color: var(--text);
  font-size: 1.125rem;
  line-height: 1.5;
  -webkit-appearance: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus { outline: none; border-color: var(--text); box-shadow: 0 0 0 3px color-mix(in srgb, var(--text) 25%, transparent); }
  &[aria-invalid="true"] { border-color: var(--danger); }
`;

const Input = styled.input`${control}`;
const Area = styled.textarea`${control} min-height: 12.5rem; resize: vertical;`;

// Space for one line is always reserved, so showing an error never moves the layout.
const ErrorText = styled.p`
  min-height: 1.5em;
  padding-left: ${({ theme }) => theme.space[1]};
  color: ${({ theme }) => theme.color.danger};
  font-size: ${({ theme }) => theme.step.caption};
  line-height: 1.5;
`;

function TextField({ label, multiline, error, id, ...inputProps }) {
  const autoId = useId();
  const fieldId = id || autoId;
  const errorId = `${fieldId}-error`;
  const Control = multiline ? Area : Input;
  return (
    <Field>
      <Label htmlFor={fieldId}>{label}</Label>
      <Control
        id={fieldId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={errorId}
        {...inputProps}
      />
      <ErrorText id={errorId}>{error || ""}</ErrorText>
    </Field>
  );
}

export default TextField;
