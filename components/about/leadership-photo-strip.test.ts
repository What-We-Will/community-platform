import { describe, expect, it } from "vitest";
import { hasPhoto, photoLabel, photoName } from "./leadership-photo-strip";

describe("photoName", () => {
  it("keeps a single name as is", () => {
    expect(photoName("Aarushi")).toBe("Aarushi");
  });

  it("drops the last name", () => {
    expect(photoName("Terry Hale")).toBe("Terry");
    expect(photoName("Sonia J.")).toBe("Sonia");
  });

  it("drops credentials and job titles", () => {
    expect(photoName("Sabrina S, PMP | Program Management & Workforce Development")).toBe(
      "Sabrina",
    );
  });
});

describe("photoLabel", () => {
  it("is just the first name without pronouns", () => {
    expect(photoLabel({ name: "Terry Hale", paragraphs: [] })).toBe("Terry");
  });

  it("adds pronouns in parentheses when given", () => {
    expect(
      photoLabel({ name: "Sabrina S, PMP | Program", pronouns: "they/them", paragraphs: [] }),
    ).toBe("Sabrina (they/them)");
  });
});

describe("hasPhoto", () => {
  it("is true only for profiles with an image", () => {
    expect(hasPhoto({ name: "A", image: "/a.jpg", paragraphs: [] })).toBe(true);
    expect(hasPhoto({ name: "B", paragraphs: [] })).toBe(false);
  });
});
