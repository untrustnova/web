import { describe, expect, it } from "bun:test";
import { blogPosts, latestBlogs } from "../data/blog";
import {
  getAllProjects,
  getLatestProjects,
  projectMeta,
} from "../data/projects";
import { translations } from "../lib/translations";

describe("projects data", () => {
  it("returns 5 projects for en", () => {
    expect(getAllProjects("en").length).toBe(5);
  });

  it("returns 3 latest projects", () => {
    expect(getLatestProjects("en").length).toBe(3);
  });

  it("localizes project descriptions by language", () => {
    const en = getAllProjects("en")[0];
    const id = getAllProjects("id")[0];
    const enText = translations.en.projects.list.find((p) => p.id === 1);
    const idText = translations.id.projects.list.find((p) => p.id === 1);
    expect(en.description).toBe(enText.desc);
    expect(id.description).toBe(idText.desc);
    expect(en.description).not.toBe(id.description);
  });

  it("merges static meta with localized text", () => {
    const project = getAllProjects("en")[1];
    expect(project.tags).toEqual(projectMeta[2].tags);
    expect(project.category).toBe(projectMeta[2].category);
    expect(project.github).toBeDefined();
    expect(project.image).toBeDefined();
  });
});

describe("blog data", () => {
  it("has 3 posts", () => {
    expect(blogPosts.length).toBe(3);
  });

  it("exposes latestBlogs as the first 3", () => {
    expect(latestBlogs.length).toBe(3);
    expect(latestBlogs[0].slug).toBe(blogPosts[0].slug);
  });

  it("assigns a unique author avatar per post (no duplication)", () => {
    const images = blogPosts.map((p) => p.authorImage);
    const unique = new Set(images);
    expect(unique.size).toBe(blogPosts.length);
  });

  it("posts include required fields", () => {
    const required = [
      "slug",
      "title",
      "excerpt",
      "mdxContent",
      "author",
      "authorRole",
      "authorBio",
      "date",
      "readTime",
      "category",
      "image",
      "featured",
      "relatedPosts",
      "authorImage",
    ];
    for (const post of blogPosts) {
      for (const key of required) {
        expect(post[key]).toBeDefined();
      }
      expect(Array.isArray(post.tags)).toBe(true);
    }
  });
});

describe("translations coverage", () => {
  it("has a blog section in both locales", () => {
    expect(translations.en.blog).toBeDefined();
    expect(translations.id.blog).toBeDefined();
  });

  it("pricing plans cover all 6 service categories in both locales", () => {
    const categories = ["web", "app", "it", "design", "content", "animation"];
    for (const lang of ["en", "id"]) {
      for (const cat of categories) {
        expect(translations[lang].pricing.plans[cat].length).toBe(3);
      }
    }
  });
});
