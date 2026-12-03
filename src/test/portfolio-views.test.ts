import { describe, expect, it } from "vitest";
import { CLIENT_LOGOS, VIEWS, categoriesFor, projectsForView } from "@/lib/site-data";

describe("portfolio views", () => {
  it("uses the requested headline per view", () => {
    expect(VIEWS.creative.headline).toBe("Creative Technologist");
    expect(VIEWS.software.headline).toBe("Software Engineer & AI Developer");
    expect(VIEWS.tech.headline).toBe("Network Specialist & Data Analyst");
    expect(VIEWS.academic.headline).toBe("CS Graduate & BCI Researcher");
  });
  it("shows only projects tagged for each view", () => {
    for (const v of ["creative", "software", "tech", "academic"] as const) {
      expect(projectsForView(v).every((p) => p.view_type === v)).toBe(true);
    }
    expect(projectsForView("tech").map((p) => p.name)).toEqual(["CREVANT Power BI Dashboard", "Network Traffic Analyzer"]);
    expect(projectsForView("academic").map((p) => p.name)).toContain("BCI System");
    expect(projectsForView("creative").map((p) => p.name)).not.toContain("BCI System");
  });
  it("builds filter tabs only from tags in the data", () => {
    expect(categoriesFor(projectsForView("tech"))).toEqual(["All", "Data", "Power BI", "Networking"]);
  });
  it("reads client logos from the JSON", () => expect(CLIENT_LOGOS.length).toBeGreaterThan(0));
});
