export const topics = {
  access: "Ask for the app",
  plan: "Question about a plan",
  "custom-plan": "Custom plan for a larger team",
  support: "Help with the app",
  privacy: "Request about my data",
  other: "Something else",
} as const;

export type ContactTopic = keyof typeof topics;

export const isTopic = (value: string | null): value is ContactTopic => value !== null && Object.hasOwn(topics, value);

/** Maximum characters. Email uses the SMTP limit. */
export const limits = { name: 80, email: 254, phone: 20, message: 2000 } as const;

export type ContactField = "name" | "email" | "phone" | "topic" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;
export type Contact = Omit<ContactValues, "topic"> & { topic: ContactTopic };

export type ContactState = {
  status: "idle" | "invalid" | "failed" | "sent";
  message?: string;
  /** What the person typed, so the form can show it again. */
  values: ContactValues;
  errors: ContactErrors;
};

export const initialContactState: ContactState = {
  status: "idle",
  values: { name: "", email: "", phone: "", topic: "", message: "" },
  errors: {},
};

/** A line break here could add a header to the email. */
const controlCharacter = /[\x00-\x1f\x7f-\x9f\u2028\u2029]/;

const tooLong = (max: number) => `Use ${max} characters or fewer.`;
const oneLine = "Use plain text on one line.";

export function validateContact(form: FormData): { values: ContactValues; errors: ContactErrors; contact: Contact | null } {
  const read = (field: ContactField) => {
    const value = form.get(field);
    return typeof value === "string" ? value : "";
  };
  const values: ContactValues = {
    name: read("name").trim(),
    email: read("email").trim(),
    phone: read("phone").trim(),
    topic: read("topic"),
    // Browsers send CRLF but count a line break as one character.
    message: read("message").replace(/\r\n?/g, "\n").trim(),
  };
  const errors: ContactErrors = {};

  if (!values.name) errors.name = "Enter your name.";
  else if (values.name.length > limits.name) errors.name = tooLong(limits.name);
  else if (controlCharacter.test(values.name)) errors.name = oneLine;

  if (!values.email) errors.email = "Enter your email address.";
  else if (values.email.length > limits.email) errors.email = tooLong(limits.email);
  else if (controlCharacter.test(values.email) || !/^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:".]{2,}$/.test(values.email))
    errors.email = "Enter a full email address, such as name@example.com.";

  let phone = "";
  if (values.phone) {
    const match = values.phone.length <= limits.phone && /^(?:\+?91|0)?([1-9]\d{9})$/.exec(values.phone.replace(/[ ().-]/g, ""));
    if (match) phone = `+91${match[1]}`;
    else errors.phone = "Enter a 10-digit Indian phone number, or leave this field empty.";
  }

  if (!isTopic(values.topic)) errors.topic = "Choose a topic.";

  if (!values.message) errors.message = "Write your message.";
  else if (values.message.length > limits.message) errors.message = tooLong(limits.message);

  const valid = Object.keys(errors).length === 0;
  return { values, errors, contact: valid && isTopic(values.topic) ? { ...values, phone, topic: values.topic } : null };
}

export function contactEmail({ name, email, phone, topic, message }: Contact) {
  return {
    subject: `SalarySaathi website: ${topics[topic]}`,
    text: `Topic: ${topics[topic]}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not given"}\n\n${message}\n`,
  };
}
