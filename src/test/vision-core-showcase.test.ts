import { describe, expect, it } from "vitest";
import { ALL_INSTAGRAM_REELS, ALL_SOCIAL, PROJECTS } from "@/lib/site-data";

const vc = PROJECTS.find((p) => p.slug === "vision-core-studio");

describe("Vision Core Studio showcase", () => {
  it("has the nine supplied before-and-after thumbnails", () => expect(vc?.gallery).toHaveLength(9));
  it("shows branding as one combined identity", () => expect(vc?.branding).toHaveLength(1));
  it("lists all three social grids and six reels in the Work showcases", () => {
    expect(ALL_SOCIAL).toHaveLength(3);
    expect(ALL_INSTAGRAM_REELS.map((r) => r.id)).toEqual(["DfiyTn0B4me", "Da-gGs4Mw8g", "DbboNQ8ByYP", "DbbYklTp5bN", "Da5auMdOHd7", "Da5WzglB-9e"]);
  });
});
