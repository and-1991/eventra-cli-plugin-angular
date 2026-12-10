import { describe, expect, it } from "vitest";

import { parseAngularTemplate } from "../src/parse-angular-template";
import { transformAngularTemplate } from "../src/transform";

const TEMPLATE = `<button data-track="op.literal"></button><i [attr.data-track]="name"></i><b event="ev"></b>`;

describe("event attributes named by the host CLI", () => {
  it("reads only `event` when none are named (an older CLI)", () => {
    expect(parseAngularTemplate(TEMPLATE).templateEvents).toEqual([{ kind: "literal", value: "ev" }]);
  });

  it("reads every named attribute, literal and bound", () => {
    expect(parseAngularTemplate(TEMPLATE, ["event", "data-track"]).templateEvents.map((e) => [e.kind, e.value])).toEqual([
      ["literal", "op.literal"],
      ["dynamic", "name"],
      ["literal", "ev"],
    ]);
  });

  it("takes them from the transform input", async () => {
    const { modules } = await transformAngularTemplate({ path: "/p/a.component.html", source: TEMPLATE, eventAttributes: ["event", "data-track"] });
    expect(modules[0]!.content).toContain(`"op.literal"`);
  });
});
