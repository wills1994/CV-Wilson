/* eslint-env jest */
import {
  setup,
  cleanup,
  renderApp,
  click,
  setFieldValue,
  flushAsync,
  findButton,
} from "../test-utils";

let container;

beforeEach(async () => {
  setup();
  container = await renderApp("/en");
});

afterEach(cleanup);

const expectScrolledTo = (selector) => {
  expect(document.querySelector(selector).scrollIntoView).toHaveBeenCalledWith({
    behavior: "smooth",
  });
};

describe("Buttons", () => {
  test("header navigation buttons scroll to their sections", async () => {
    const navItems = [
      ["Skills", "#skills"],
      ["Experience", "#experience"],
      ["Certifications", "#certifications"],
      ["Contact", "#contact"],
    ];

    for (const [label, selector] of navItems) {
      const button = findButton(container, label);
      expect(button).toBeTruthy();
      document.querySelector(selector).scrollIntoView.mockClear();
      await click(button);
      expectScrolledTo(selector);
    }

    const cta = findButton(container, "Get in Touch");
    expect(cta).toBeTruthy();
    document.querySelector("#contact").scrollIntoView.mockClear();
    await click(cta);
    expectScrolledTo("#contact");
  });

  test("hero buttons scroll to experience and contact", async () => {
    const viewExperience = findButton(container, "View Experience");
    expect(viewExperience).toBeTruthy();
    await click(viewExperience);
    expectScrolledTo("#experience");

    const contactMe = findButton(container, "Contact Me");
    expect(contactMe).toBeTruthy();
    document.querySelector("#contact").scrollIntoView.mockClear();
    await click(contactMe);
    expectScrolledTo("#contact");
  });

  test("mobile menu opens, navigates and closes", async () => {
    const menuToggle = container.querySelector('button[aria-label="Toggle menu"]');
    expect(menuToggle).toBeTruthy();
    expect(container.querySelector("header nav.flex-col")).toBeNull();

    await click(menuToggle);
    const mobileNav = container.querySelector("header nav.flex-col");
    expect(mobileNav).not.toBeNull();

    const mobileSkills = findButton(mobileNav, "Skills");
    expect(mobileSkills).toBeTruthy();
    document.querySelector("#skills").scrollIntoView.mockClear();
    await click(mobileSkills);

    expectScrolledTo("#skills");
    expect(container.querySelector("header nav.flex-col")).toBeNull();
  });

  test("hero scroll indicator scrolls down to skills", async () => {
    const scrollIndicator = container.querySelector('button[aria-label="Scroll"]');
    expect(scrollIndicator).toBeTruthy();
    document.querySelector("#skills").scrollIntoView.mockClear();
    await click(scrollIndicator);
    expectScrolledTo("#skills");
  });

  test("experience details button expands and collapses achievements", async () => {
    const category = "IAM Architecture & High Availability (OneID)";
    expect(container.textContent).not.toContain(category);

    let toggle = container.querySelector('[data-testid="toggle-details-0"]');
    expect(toggle.textContent).toContain("Show details");

    await click(toggle);
    toggle = container.querySelector('[data-testid="toggle-details-0"]');
    expect(toggle.textContent).toContain("Hide details");
    expect(container.textContent).toContain(category);

    await click(toggle);
    toggle = container.querySelector('[data-testid="toggle-details-0"]');
    expect(toggle.textContent).toContain("Show details");
    expect(container.textContent).not.toContain(category);
  });

  test("contact form sends the message through Web3Forms", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    const form = container.querySelector("#contact form");
    expect(form).toBeTruthy();

    await setFieldValue(form.querySelector('input[type="text"]'), "Test User");
    await setFieldValue(
      form.querySelector("textarea"),
      "Hello from the test suite"
    );

    const submit = findButton(container, "Send Message");
    expect(submit).toBeTruthy();
    await click(submit);
    await flushAsync();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toEqual({
      access_key: "6ff195a2-7fa3-4699-8434-ab97173fa068",
      name: "Test User",
      message: "Hello from the test suite",
      from_name: "Portfolio Contact Form",
      subject: "Portfolio Contact: Test User",
      botcheck: "",
    });
    expect(container.querySelector("#contact").textContent).toContain(
      "Message sent!"
    );
  });

  test("contact form trims input and rejects invalid lengths before sending", async () => {
    const form = container.querySelector("#contact form");
    const nameInput = form.querySelector('input[name="name"]');
    const messageInput = form.querySelector('textarea[name="message"]');

    await setFieldValue(nameInput, "   ");
    await setFieldValue(messageInput, "short");
    await click(findButton(container, "Send Message"));
    await flushAsync();

    expect(global.fetch).not.toHaveBeenCalled();
    expect(nameInput.getAttribute("aria-invalid")).toBe("true");
    expect(messageInput.getAttribute("aria-invalid")).toBe("true");
    const contactText = container.querySelector("#contact").textContent;
    expect(contactText).toContain(
      "Please enter a name between 2 and 80 characters."
    );
    expect(contactText).toContain(
      "Please enter a message between 10 and 2000 characters."
    );

    await setFieldValue(nameInput, "a".repeat(81));
    await setFieldValue(messageInput, "b".repeat(2001));
    await click(findButton(container, "Send Message"));
    await flushAsync();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("contact form drops honeypot submissions without calling Web3Forms", async () => {
    const form = container.querySelector("#contact form");
    const botcheck = form.querySelector('input[name="botcheck"]');
    expect(botcheck).toBeTruthy();

    await click(botcheck);
    expect(botcheck.checked).toBe(true);
    await setFieldValue(form.querySelector('input[name="name"]'), "Bot User");
    await setFieldValue(
      form.querySelector("textarea[name='message']"),
      "This message was submitted by a bot."
    );
    await click(findButton(container, "Send Message"));
    await flushAsync();

    expect(global.fetch).not.toHaveBeenCalled();
    expect(container.querySelector("#contact").textContent).toContain(
      "Message sent!"
    );
  });

  test("contact form shows an error when Web3Forms rejects the message", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ success: false, message: "Invalid access key" }),
    });

    const form = container.querySelector("#contact form");
    await setFieldValue(form.querySelector('input[type="text"]'), "Test User");
    await setFieldValue(form.querySelector("textarea"), "This should fail");

    const submit = findButton(container, "Send Message");
    await click(submit);
    await flushAsync();

    const contactText = container.querySelector("#contact").textContent;
    expect(contactText).toContain(
      "Failed to send message. Please try again or email directly."
    );
    expect(contactText).not.toContain("Message sent!");
  });
});
