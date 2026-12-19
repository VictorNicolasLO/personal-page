import { useState } from "react";
import useTextField from "../../../../../components/text-field/hooks/usetTextField";
import { useContactsProvider } from "../../../providers/contact.provider";

const textValidator = (text) => text.trim() !== "";
const emailValidator = (mail) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.trim());

function useContactForm() {
  const { sendMessage, setEmailSent, setError } = useContactsProvider();
  const [honeypot, setHoneypot] = useState("");

  const name = useTextField(textValidator, "Please enter your name");
  const email = useTextField(emailValidator, "Please enter a valid email");
  const message = useTextField(textValidator, "Please write a message");

  async function sendEmail() {
    setEmailSent(false);
    setError(null);
    // Run every validator so all errors show at once, then focus the first invalid field.
    const results = [
      ["contact-name", name.validate()],
      ["contact-email", email.validate()],
      ["contact-message", message.validate()],
    ];
    const firstInvalid = results.find(([, valid]) => !valid);
    if (firstInvalid) {
      document.getElementById(firstInvalid[0])?.focus();
      return;
    }
    if (honeypot) return; // looks like a bot: pretend success without writing anything
    const sent = await sendMessage(name.text.trim(), email.text.trim(), message.text.trim());
    if (sent) {
      name.clear();
      email.clear();
      message.clear();
    }
  }

  return {
    nameInput: name.input,
    emailInput: email.input,
    messageInput: message.input,
    honeypotInput: { value: honeypot, onChange: (e) => setHoneypot(e.target.value) },
    sendEmail,
  };
}

export default useContactForm;
