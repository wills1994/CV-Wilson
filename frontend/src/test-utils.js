/* eslint-env jest */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container;
let root;

export const setup = () => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  global.fetch = jest.fn();
};

export const cleanup = () => {
  act(() => {
    root.unmount();
  });
  container.remove();
  container = null;
  root = null;
};

export const renderApp = async (path = "/en") => {
  window.history.pushState({}, "", path);
  await act(async () => {
    root.render(<App />);
  });
  return container;
};

export const click = async (element) => {
  await act(async () => {
    element.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true })
    );
  });
};

export const setFieldValue = async (element, value) => {
  const prototype =
    element.tagName === "TEXTAREA"
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, "value").set;
  await act(async () => {
    setter.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

export const flushAsync = async () => {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
};

export const findButton = (rootElement, text, { exact = true } = {}) =>
  [...rootElement.querySelectorAll("button")].find((button) =>
    exact
      ? button.textContent.trim() === text
      : button.textContent.includes(text)
  );
