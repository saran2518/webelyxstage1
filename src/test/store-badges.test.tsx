import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import StoreBadges from "@/components/StoreBadges";

const urls = vi.hoisted(() => ({ APP_STORE_URL: "", PLAY_STORE_URL: "" }));
vi.mock("@/components/EarlyAccessButton", () => urls);

afterEach(() => { cleanup(); urls.APP_STORE_URL = ""; urls.PLAY_STORE_URL = ""; });

describe("footer store destinations", () => {
  it("keeps both unlinked until destinations are supplied", () => {
    render(<StoreBadges />);
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(screen.getByAltText("App Store, coming soon").closest("a")).toBeNull();
    expect(screen.getByAltText("Google Play, coming soon").closest("a")).toBeNull();
  });
  it("links Google independently using the early-access destination", () => {
    urls.PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=test";
    render(<StoreBadges />);
    expect(screen.getByText("Coming soon on the App Store")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get it on Google Play" })).toHaveAttribute("href", urls.PLAY_STORE_URL);
    expect(screen.getByAltText("App Store, coming soon").closest("a")).toBeNull();
  });
  it("links Apple independently", () => {
    urls.APP_STORE_URL = "https://apps.apple.com/app/test";
    render(<StoreBadges />);
    expect(screen.getByText("Coming soon on Google Play")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Download on the App Store" })).toHaveAttribute("href", urls.APP_STORE_URL);
    expect(screen.getByAltText("Google Play, coming soon").closest("a")).toBeNull();
  });
  it("removes the announcement when both links are ready and opens safely in new tabs", () => {
    urls.APP_STORE_URL = "https://apps.apple.com/app/test";
    urls.PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=test";
    render(<StoreBadges />);
    expect(screen.queryByText(/Coming soon/)).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(2);
    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});