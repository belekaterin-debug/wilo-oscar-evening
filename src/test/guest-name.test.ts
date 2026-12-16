import { describe, expect, it } from "vitest";

import { guestName } from "@/lib/program";

describe("графа «Утвердил»", () => {
  it("подставляет имя из параметра ?name", () => {
    expect(guestName("Иван Иванов")).toBe("Иван Иванов");
    expect(guestName("Иван+Иванов")).toBe("Иван Иванов");
  });
  it("без параметра пишет «Уважаемый Гость»", () => {
    expect(guestName(undefined)).toBe("Уважаемый Гость");
    expect(guestName("   ")).toBe("Уважаемый Гость");
  });
});
