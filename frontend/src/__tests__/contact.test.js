/* eslint-env jest */
import {
  CONTACT_LIMITS,
  CONTACT_REQUEST_TIMEOUT_MS,
  validateContactForm,
  submitContact,
} from "../lib/contact";
import {
  WEB3FORMS_ENDPOINT,
  WEB3FORMS_ACCESS_KEY,
  buildWeb3FormsPayload,
} from "../lib/web3forms";

const VALID_INPUT = {
  name: "Test User",
  message: "Hello from the test suite",
  botcheck: false,
};

describe("Contact submission module", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test("exposes the documented limits and default timeout", () => {
    expect(CONTACT_LIMITS).toEqual({
      nameMin: 2,
      nameMax: 80,
      messageMin: 10,
      messageMax: 2000,
    });
    expect(CONTACT_REQUEST_TIMEOUT_MS).toBe(12000);
  });

  test("trims input and sends only name and message through the transport", async () => {
    const transport = jest.fn().mockResolvedValue(undefined);

    const result = await submitContact(
      {
        name: "  Test User  ",
        message: "  Hello from the test suite  ",
        botcheck: false,
      },
      { transport }
    );

    expect(result).toEqual({ status: "ok" });
    expect(transport).toHaveBeenCalledTimes(1);
    expect(transport).toHaveBeenCalledWith(
      { name: "Test User", message: "Hello from the test suite" },
      { signal: expect.any(AbortSignal) }
    );
  });

  test("returns validation errors without calling the transport", async () => {
    const transport = jest.fn();

    await expect(
      submitContact({ name: "   ", message: "short" }, { transport })
    ).resolves.toEqual({
      status: "validation",
      errors: {
        name: "contact.validationName",
        message: "contact.validationMessage",
      },
    });

    await expect(
      submitContact(
        { name: "a".repeat(81), message: "b".repeat(2001) },
        { transport }
      )
    ).resolves.toEqual({
      status: "validation",
      errors: {
        name: "contact.validationName",
        message: "contact.validationMessage",
      },
    });

    expect(transport).not.toHaveBeenCalled();
  });

  test("rejects control characters but allows newlines and tabs in the message", async () => {
    const transport = jest.fn().mockResolvedValue(undefined);

    await expect(
      submitContact(
        { name: "Bad\u0007Name", message: "Valid message here" },
        { transport }
      )
    ).resolves.toEqual({
      status: "validation",
      errors: { name: "contact.validationName" },
    });

    await expect(
      submitContact(
        { name: "Test User", message: "Line one\nLine two\tindented" },
        { transport }
      )
    ).resolves.toEqual({ status: "ok" });

    expect(transport).toHaveBeenCalledTimes(1);
  });

  test("drops honeypot submissions as ok without calling the transport", async () => {
    const transport = jest.fn();

    await expect(
      submitContact({ ...VALID_INPUT, botcheck: true }, { transport })
    ).resolves.toEqual({ status: "ok" });
    expect(transport).not.toHaveBeenCalled();
  });

  test("maps a transport rejection to failure", async () => {
    const transport = jest.fn().mockRejectedValue(new Error("Provider down"));

    await expect(
      submitContact(VALID_INPUT, { transport })
    ).resolves.toEqual({ status: "failure" });
  });

  test("times out a hanging transport, aborts its signal and reports failure", async () => {
    jest.useFakeTimers();
    let receivedSignal;
    const transport = jest.fn((_input, { signal }) => {
      receivedSignal = signal;
      return new Promise(() => {});
    });

    const pending = submitContact(VALID_INPUT, { transport, timeoutMs: 50 });
    await Promise.resolve();
    jest.advanceTimersByTime(50);

    await expect(pending).resolves.toEqual({ status: "failure" });
    expect(transport).toHaveBeenCalledTimes(1);
    expect(receivedSignal).toBeInstanceOf(AbortSignal);
    expect(receivedSignal.aborted).toBe(true);
  });

  test("clears the timeout after a fast response", async () => {
    jest.useFakeTimers();
    const transport = jest.fn().mockResolvedValue(undefined);

    await expect(
      submitContact(VALID_INPUT, { transport, timeoutMs: 50 })
    ).resolves.toEqual({ status: "ok" });
    expect(jest.getTimerCount()).toBe(0);
  });

  test("Web3Forms payload carries the provider key and sanitized subject", () => {
    expect(
      buildWeb3FormsPayload(
        { name: "Test\nUser", message: "Hello" },
        "test-key"
      )
    ).toEqual({
      access_key: "test-key",
      name: "Test\nUser",
      message: "Hello",
      from_name: "Portfolio Contact Form",
      subject: "Portfolio Contact: Test User",
      botcheck: "",
    });
  });

  test("Web3Forms adapter uses the production endpoint and key", () => {
    expect(WEB3FORMS_ENDPOINT).toBe("https://api.web3forms.com/submit");
    expect(WEB3FORMS_ACCESS_KEY).toBe(
      "6ff195a2-7fa3-4699-8434-ab97173fa068"
    );
  });

  test("validateContactForm accepts valid values", () => {
    expect(validateContactForm(VALID_INPUT)).toEqual({});
  });
});
