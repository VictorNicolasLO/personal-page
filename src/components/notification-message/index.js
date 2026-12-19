import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import styled, { keyframes } from "styled-components";

const grow = keyframes`from { opacity: 0; transform: scaleX(0); } to { opacity: 1; transform: scaleX(1); }`;
const fade = keyframes`from { opacity: 0; } to { opacity: 1; }`;

const Toast = styled.div`
  position: fixed;
  top: ${({ theme }) => theme.space[3]};
  left: 0;
  right: 0;
  z-index: 9000;
  width: calc(100% - 2 * ${({ theme }) => theme.layout.gutter});
  max-width: 25rem;
  margin: auto;
  padding: ${({ theme }) => `${theme.space[3]} ${theme.space[5]}`};
  background: ${({ theme }) => theme.color.card};
  color: ${({ theme }) => theme.color.text};
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: ${({ theme }) => theme.radius.sm};
  box-shadow: ${({ theme }) => theme.shadow.card};
  text-align: center;
  line-height: 1.5;
  animation: ${grow} 0.4s;
  transition: opacity 0.2s;
  opacity: ${({ $fading }) => ($fading ? 0 : 1)};

  & > * {
    opacity: 0;
    animation: ${fade} 0.4s 0.4s forwards;
  }
`;

// `open` shows it; it closes itself after `closeTime` seconds.
function NotificationMessage({ message, onClose, open, closeTime }) {
  const [fading, setFading] = React.useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setFading(false);
    const fade = setTimeout(() => setFading(true), closeTime * 1000 - 200);
    const close = setTimeout(onClose, closeTime * 1000);
    return () => {
      clearTimeout(fade);
      clearTimeout(close);
    };
  }, [open, onClose, closeTime]);

  if (!open) return null;
  return ReactDOM.createPortal(
    <Toast role="status" $fading={fading}>
      <div>{message}</div>
    </Toast>,
    document.body
  );
}

export default NotificationMessage;
