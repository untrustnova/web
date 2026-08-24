import { describe, expect, it } from "bun:test";
import { translations } from "../lib/translations";

describe("translations", () => {
  it("has en and id locales", () => {
    expect(translations.en).toBeDefined();
    expect(translations.id).toBeDefined();
  });

  it("en has all required sections", () => {
    const required = [
      "common",
      "home",
      "services",
      "pricing",
      "projects",
      "team",
      "contact",
    ];
    for (const section of required) {
      expect(translations.en[section]).toBeDefined();
    }
  });

  it("id mirrors en structure", () => {
    const required = [
      "common",
      "home",
      "services",
      "pricing",
      "projects",
      "team",
      "contact",
    ];
    for (const section of required) {
      expect(translations.id[section]).toBeDefined();
    }
  });

  it("has timeline entries in home", () => {
    expect(Array.isArray(translations.en.home.timeline)).toBe(true);
    expect(translations.en.home.timeline.length).toBeGreaterThan(0);
  });

  it("has services list with at least 6 items", () => {
    expect(translations.en.services.list.length).toBeGreaterThanOrEqual(6);
  });
});
