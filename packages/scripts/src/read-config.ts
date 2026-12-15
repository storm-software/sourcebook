/* -------------------------------------------------------------------

                   🗲 Storm Software - Sourcebook

 This code was released as part of the Sourcebook project. Sourcebook
 is maintained by Storm Software under the Apache-2.0 license, and is
 free for commercial and private use. For more information, please visit
 our licensing page at https://stormsoftware.com/licenses/projects/sourcebook.

 Website:                  https://stormsoftware.com
 Repository:               https://github.com/storm-software/sourcebook
 Documentation:            https://docs.stormsoftware.com/projects/sourcebook
 Contact:                  https://stormsoftware.com/contact

 SPDX-License-Identifier:  Apache-2.0

 ------------------------------------------------------------------- */


import {
  readSourcebookConfig

} from "./load-config.js";
import type {SourcebookConfigScope} from "./load-config.js";

export {
  readCursorRuleEntries,
  readSourcebookConfig
} from "./load-config.js";
export type { SourcebookConfigScope } from "./load-config.js";

// `import.meta.main` follows symlinks, so the reader also runs when the skill
// directory is linked (for example `.claude/skills` -> `.agents/skills`).
if (import.meta.main) {
  try {
    process.stdout.write(
      `${JSON.stringify(
        await readSourcebookConfig(
          process.argv[2],
          process.argv[3] as SourcebookConfigScope
        )
      )}\n`
    );
  } catch (error) {
    process.stderr.write(
      `Sourcebook: ${error instanceof Error ? error.message : String(error)}\n`
    );
    process.exitCode = 1;
  }
}
