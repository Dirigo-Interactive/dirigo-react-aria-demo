import { useState } from "react";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select,
  SelectValue,
  Text,
  TextArea,
  TextField,
} from "react-aria-components";

const ORG_TYPES = [
  "Municipality",
  "School or library",
  "Agency, nonprofit, or vendor",
  "Regional organization",
  "Something else",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function findErrors(v) {
  return {
    name: v.name.trim() ? null : "Enter your name.",
    email: !v.email.trim() ? "Enter your email address." : EMAIL_RE.test(v.email.trim()) ? null : "Enter an email address like name@example.org.",
    message: v.message.trim() ? null : "Tell us a little about what you need.",
  };
}

/* "Write to us" form. Errors appear when you try to send, focus moves to the first one,
   and each error clears as soon as the field is fixed (so nothing shifts under the
   pointer when you press Send). React Aria wires labels, descriptions and errors together.
   This is a demo: sending shows a confirmation and sends nothing. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [tried, setTried] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const errors = findErrors(values);
  const field = (key) => ({
    name: key,
    value: values[key],
    onChange: (v) => setValues((prev) => ({ ...prev, [key]: v })),
    isRequired: true,
    isInvalid: tried && !!errors[key],
  });

  if (sent) {
    return (
      <div className="di-notice" data-tone="success" role="status" tabIndex={-1} ref={(el) => el && el.focus()}>
        <strong>Thanks.</strong> This is a demo, so nothing was sent.{" "}
        <Button className="site-text-btn" onPress={() => setSent(false)}>Write another message</Button>
      </div>
    );
  }

  return (
    <Form
      className="react-aria-Form site-form"
      validationBehavior="aria"
      onSubmit={(e) => {
        e.preventDefault();
        const firstBad = ["name", "email", "message"].find((k) => errors[k]);
        if (firstBad) {
          setTried(true);
          e.currentTarget.querySelector(`[name="${firstBad}"]`)?.focus();
          return;
        }
        setTried(false);
        setValues({ name: "", email: "", message: "" });
        setSent(true);
      }}
    >
      <p className="site-form-note">All fields are required unless marked optional.</p>
      <div className="site-form-row">
        <TextField {...field("name")}>
          <Label>Your name</Label>
          <Input autoComplete="name" />
          <FieldError>{errors.name}</FieldError>
        </TextField>
        <TextField {...field("email")} type="email">
          <Label>Email</Label>
          <Input autoComplete="email" />
          <FieldError>{errors.email}</FieldError>
        </TextField>
      </div>
      <div className="site-form-row">
        <TextField name="org">
          <Label>Organization (optional)</Label>
          <Input autoComplete="organization" />
        </TextField>
        <Select name="type" placeholder="Choose one">
          <Label>Type of organization (optional)</Label>
          <Button>
            <SelectValue />
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
          </Button>
          <Popover>
            <ListBox>
              {ORG_TYPES.map((t) => <ListBoxItem key={t} id={t}>{t}</ListBoxItem>)}
            </ListBox>
          </Popover>
        </Select>
      </div>
      <TextField {...field("message")}>
        <Label>How can we help?</Label>
        <TextArea />
        <Text slot="description">A sentence or two is plenty.</Text>
        <FieldError>{errors.message}</FieldError>
      </TextField>
      <div>
        <Button type="submit" className="site-btn" data-variant="gold">Send message</Button>
      </div>
    </Form>
  );
}
