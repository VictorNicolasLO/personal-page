import { useCallback, useEffect, useRef, useState } from "react";
import { saveContactMessage } from "../../../firebase";

export function useContacts() {
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // Resolves true when the message was stored, so callers only clear the form on success.
  const sendMessage = useCallback(async (name, email, message) => {
    setLoading(true);
    setError(null);
    try {
      await saveContactMessage({ name, email, message });
      if (mounted.current) setEmailSent(true);
      return true;
    } catch (e) {
      if (mounted.current) {
        setError("Something went wrong and your message was not sent. Please try again.");
      }
      return false;
    } finally {
      if (mounted.current) setLoading(false);
    }
  }, []);

  return { sendMessage, loading, emailSent, setEmailSent, error, setError };
}
