import { web3FormsTransport } from "./web3forms";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  messageMin: 10,
  messageMax: 2000,
};
export const CONTACT_REQUEST_TIMEOUT_MS = 12000;

const DISALLOWED_NAME_CHARS = /[\u0000-\u001f\u007f]/;
const DISALLOWED_MESSAGE_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

export const validateContactForm = ({ name = "", message = "" } = {}) => {
  const errors = {};
  if (
    name.length < CONTACT_LIMITS.nameMin ||
    name.length > CONTACT_LIMITS.nameMax ||
    DISALLOWED_NAME_CHARS.test(name)
  ) {
    errors.name = "contact.validationName";
  }
  if (
    message.length < CONTACT_LIMITS.messageMin ||
    message.length > CONTACT_LIMITS.messageMax ||
    DISALLOWED_MESSAGE_CHARS.test(message)
  ) {
    errors.message = "contact.validationMessage";
  }
  return errors;
};

/**
 * Validates a contact submission, drops honeypot bots and sends through the
 * injected transport with a timeout. Never throws; returns a discriminated
 * result: { status: "ok" } | { status: "validation", errors } | { status: "failure" }.
 */
export const submitContact = async (
  { name = "", message = "", botcheck = false } = {},
  { transport = web3FormsTransport, timeoutMs = CONTACT_REQUEST_TIMEOUT_MS } = {}
) => {
  const trimmed = { name: name.trim(), message: message.trim() };

  const errors = validateContactForm(trimmed);
  if (Object.keys(errors).length > 0) {
    return { status: "validation", errors };
  }

  // Honeypot field filled: silently drop bot submissions without calling the provider.
  if (botcheck) {
    return { status: "ok" };
  }

  const controller = new AbortController();
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      reject(new Error("Contact submission timed out"));
    }, timeoutMs);
  });

  try {
    await Promise.race([
      Promise.resolve().then(() =>
        transport(trimmed, { signal: controller.signal })
      ),
      timeout,
    ]);
    return { status: "ok" };
  } catch {
    return { status: "failure" };
  } finally {
    clearTimeout(timeoutId);
  }
};
