import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SimpleCaptcha } from "./SimpleCaptcha";

afterEach(cleanup);

describe("Standalone captcha", () => {
  it("accepts 5 for 2 + 3, but rejects 4", () => {
    render(<SimpleCaptcha lang="ru" />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Проверить" }));
    expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe("true");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "5" } });
    fireEvent.click(screen.getByRole("button", { name: "Проверить" }));
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("clears the answer and completed state when refreshing", () => {
    render(<SimpleCaptcha lang="ru" />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "5" } });
    fireEvent.click(screen.getByRole("button", { name: "Проверить" }));
    fireEvent.click(screen.getByRole("button", { name: "Другой пример" }));
    expect(screen.getByRole("textbox")).toHaveValue("");
    expect(screen.getByRole("textbox")).not.toBeDisabled();
  });
});