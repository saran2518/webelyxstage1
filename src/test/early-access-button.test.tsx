import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import EarlyAccessButton from "@/components/EarlyAccessButton";
import { social } from "@/content/media";

afterEach(cleanup);

describe("early access coming soon", () => {
  it("opens an accessible popup while the store destination is empty", async () => {
    render(<EarlyAccessButton />);
    const trigger = screen.getByRole("button", { name: "Get early access" });
    expect(trigger).toBeEnabled();
    trigger.focus();
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Launching soon in Bengaluru" })).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Follow @elyxer.co" });
    expect(link).toHaveAttribute("href", social.instagram);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});