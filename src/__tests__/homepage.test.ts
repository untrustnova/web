import { describe, expect, it, mock } from "bun:test";

const mockLucideIcon = () => "svg";

mock.module("lucide-react", () => ({
  BoxIcon: mockLucideIcon,
  CpuIcon: mockLucideIcon,
  Globe2Icon: mockLucideIcon,
  PaletteIcon: mockLucideIcon,
  SmartphoneIcon: mockLucideIcon,
  VideoIcon: mockLucideIcon,
}));

const {
  partners,
  services,
  team,
  latestProjects,
  latestBlogs,
  homepageSamplePlans,
} = await import("../data/homepage");

describe("homepage data", () => {
  it("has 8 partners", () => {
    expect(partners.length).toBe(8);
    expect(partners[0]).toMatchObject({
      name: expect.any(String),
      description: expect.any(String),
    });
  });

  it("has 6 services", () => {
    expect(services.length).toBe(6);
    expect(services[0]).toMatchObject({
      title: expect.any(String),
      cli: expect.any(String),
      desc: expect.any(String),
      active: expect.any(Boolean),
    });
  });

  it("has exactly 1 active service", () => {
    expect(services.filter((s) => s.active).length).toBe(1);
  });

  it("has 3 team members", () => {
    expect(team.length).toBe(3);
    expect(team[0]).toMatchObject({
      name: expect.any(String),
      role: expect.any(String),
      bio: expect.any(String),
      github: expect.any(String),
      image: expect.any(String),
    });
  });

  it("has 3 latest projects", () => {
    expect(latestProjects.length).toBe(3);
    expect(latestProjects[0]).toMatchObject({
      id: expect.any(Number),
      title: expect.any(String),
      description: expect.any(String),
      category: expect.any(String),
      tags: expect.any(Array),
      stars: expect.any(Number),
      contributors: expect.any(Number),
      image: expect.any(String),
      github: expect.any(String),
    });
  });

  it("has 3 latest blogs", () => {
    expect(latestBlogs.length).toBe(3);
    expect(latestBlogs[0]).toMatchObject({
      slug: expect.any(String),
      title: expect.any(String),
      excerpt: expect.any(String),
      author: expect.any(String),
      date: expect.any(String),
      readTime: expect.any(String),
      category: expect.any(String),
      image: expect.any(String),
    });
  });

  it("has 3 homepage sample plans", () => {
    expect(homepageSamplePlans.length).toBe(3);
    expect(homepageSamplePlans[0]).toMatchObject({
      serviceName: expect.any(String),
      name: expect.any(String),
      usdPrice: expect.any(Number),
      period: expect.any(String),
      desc: expect.any(String),
      features: expect.any(Array),
      cta: expect.any(String),
      popular: expect.any(Boolean),
    });
  });
});
