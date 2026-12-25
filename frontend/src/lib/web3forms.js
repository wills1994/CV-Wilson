export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

// Web3Forms access keys are public/client-side by design; can be overridden via env var.
export const WEB3FORMS_ACCESS_KEY = (
  process.env.REACT_APP_WEB3FORMS_ACCESS_KEY ||
  "6ff195a2-7fa3-4699-8434-ab97173fa068"
).trim();

export const buildWeb3FormsPayload = (
  { name, message },
  accessKey = WEB3FORMS_ACCESS_KEY
) => ({
  access_key: accessKey,
  name,
  message,
  from_name: "Portfolio Contact Form",
  subject: `Portfolio Contact: ${name.replace(/[\r\n]+/g, " ")}`,
  botcheck: "",
});

/**
 * Production contact transport. Resolves only when Web3Forms confirms the
 * submission; any HTTP, network, JSON or provider failure rejects.
 */
export const web3FormsTransport = async ({ name, message }, { signal } = {}) => {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    signal,
    body: JSON.stringify(buildWeb3FormsPayload({ name, message })),
  });
  let result = null;
  try {
    result = await response.json();
  } catch {
    result = null;
  }
  if (!response.ok || result?.success !== true) {
    throw new Error("Web3Forms submission failed");
  }
};
