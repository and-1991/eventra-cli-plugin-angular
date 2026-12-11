import * as fs from "fs";
import * as os from "os";
import * as path from "path";

/**
 * A real folder with `<name>.component.ts` declaring a component that uses `<name>.component.html` as its
 * template, for tests that run the transform on a `.html` file: an `.html` no component uses is not read.
 * Returns the path of the template (it does not have to exist) and a cleanup.
 */
export function componentOnDisk(name = "a", classBody = ""): { html: string; cleanup: () => void } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-plugin-angular-component-"));
  fs.writeFileSync(
    path.join(dir, `${name}.component.ts`),
    `@Component({ selector: "app-${name}", templateUrl: "./${name}.component.html" })\nexport class Component${name.toUpperCase()} {${classBody}}\n`,
  );
  return { html: path.join(dir, `${name}.component.html`), cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}
