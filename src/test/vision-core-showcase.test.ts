import { describe, expect, it } from "vitest";
import { ALL_INSTAGRAM_REELS, ALL_SOCIAL, PROJECTS } from "@/lib/site-data";

const vc = PROJECTS.find((p) => p.slug === "vision-core-studio");

describe("Vision Core Studio showcase", () => {
  it("has the nine supplied before-and-after thumbnails", () => expect(vc?.gallery).toHaveLength(9));
  it("shows branding as one combined identity", () => expect(vc?.branding).toHaveLength(1));
  it("shows the three social grids", () => expect(ALL_SOCIAL).toHaveLength(3));
  it("has no Instagram reels until the downloaded files are supplied", () => {
    expect(vc?.instagramReels).toBeUndefined();
    expect(ALL_INSTAGRAM_REELS).toHaveLength(0);
  });
});
