import React from "react";
import styled from "styled-components";
import { Section, Container, Stack } from "../../../../components/layout";
import SectionHeading from "../../../../components/section-heading";
import Typography from "../../../../components/typography";
import TextField from "../../../../components/text-field";
import Button from "../../../../components/button";
import NotificationMessage from "../../../../components/notification-message";
import { ShowScrollable } from "../../../../components/animation";
import { loadFirebase } from "../../../../firebase";
import { useContactsProvider } from "../../providers/contact.provider";
import useContactForm from "./hooks/useContactForm";

// Visually hidden honeypot: real visitors never fill it, bots usually do.
const Honeypot = styled.div`
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
`;

const Failure = styled.p`
  color: ${({ theme }) => theme.color.danger};
  font-weight: 600;
`;

function ContactSection() {
  const { emailInput, messageInput, nameInput, honeypotInput, sendEmail } = useContactForm();
  const { loading, emailSent, setEmailSent, error } = useContactsProvider();

  return (
    <Section id="contact" aria-labelledby="contact-title" $tone="light" $edge>
      <Container $size="narrow">
        <Stack $align="center" $gap={7} $fill>
          <ShowScrollable>
            <SectionHeading id="contact-title" title="Contact">
              <Typography variant="h3">Send me a message</Typography>
              <Typography variant="body">and I will contact you as soon as possible.</Typography>
            </SectionHeading>
          </ShowScrollable>

          <form
            noValidate
            style={{ width: "100%" }}
            onSubmit={(event) => {
              event.preventDefault();
              sendEmail();
            }}
            onFocus={() => loadFirebase().catch(() => {}) /* warm the Firebase chunks while typing */}
          >
            <Stack $gap={4}>
              <TextField id="contact-name" label="Name" name="name" autoComplete="name" required maxLength={120} {...nameInput} />
              <TextField id="contact-email" label="Email" name="email" type="email" autoComplete="email" required maxLength={200} {...emailInput} />
              <TextField id="contact-message" label="Message" name="message" multiline required maxLength={3000} {...messageInput} />
              <Honeypot aria-hidden="true">
                <label>
                  Leave this field empty
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" {...honeypotInput} />
                </label>
              </Honeypot>
              <Stack $align="center" $gap={3}>
                <Button type="submit" color="secondary" size="medium" label={
                    <>
                      Send message
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 2 11 13" />
                        <path d="M22 2 15 22l-4-9-9-4z" />
                      </svg>
                    </>
                  } loading={loading} />
                <div role="alert">{error && <Failure>{error}</Failure>}</div>
              </Stack>
            </Stack>
          </form>
        </Stack>
      </Container>
      <NotificationMessage
        message="Great! now just wait a little I will contact you shortly!"
        open={emailSent}
        closeTime={8}
        onClose={() => setEmailSent(false)}
      />
    </Section>
  );
}

export default ContactSection;
