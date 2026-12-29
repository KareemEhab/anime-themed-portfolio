export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** For fields that end up in an email header, where a line break could start a new header. */
function line(value: unknown): string {
  return text(value).replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function readContact(body: unknown): ContactInput {
  const source = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  return {
    name: line(source.name),
    email: line(source.email),
    subject: line(source.subject),
    message: text(source.message),
  };
}

export function checkContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.name.length < 2 || input.name.length > 80) errors.name = "Enter your name, between 2 and 80 characters.";
  if (!EMAIL.test(input.email) || input.email.length > 120) errors.email = "Enter an email address like name@example.com.";
  if (input.subject.length < 3 || input.subject.length > 120) errors.subject = "Enter a subject, between 3 and 120 characters.";
  if (input.message.length < 10 || input.message.length > 3000) errors.message = "Write a message, between 10 and 3,000 characters.";
  return errors;
}
