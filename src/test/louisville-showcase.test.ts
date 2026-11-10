import { describe, expect, it } from "vitest";
import { ALL_LONGFORM, ALL_THUMBNAILS, PROJECTS } from "@/lib/site-data";

const lps = PROJECTS.find((p) => p.slug === "louisville-podcast-studio");

describe("Louisville Podcast Studio showcase", () => {
  it("uses the studio logo as its cover", () => {
    expect(lps?.image).toContain("louisville-podcast-logo");
    expect(lps?.imageFit).toBe("contain");
  });

  it("has all 15 thumbnails, also listed in the Thumbnails section", () => {
    expect(lps?.gallery).toHaveLength(15);
    expect(ALL_THUMBNAILS.length).toBeGreaterThanOrEqual(15);
  });

  it("embeds the three long-form edits, also listed in the Long-form section", () => {
    expect(lps?.videos?.map((v) => v.id)).toEqual(["qJlBkHTQo0k", "Nej4kgg3WAY", "A2ilae_DmvU"]);
    expect(ALL_LONGFORM.map((v) => v.id)).toEqual(expect.arrayContaining(["qJlBkHTQo0k", "Nej4kgg3WAY", "A2ilae_DmvU"]));
  });
});
