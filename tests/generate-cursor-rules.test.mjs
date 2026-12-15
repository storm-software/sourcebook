/* -------------------------------------------------------------------

                   🗲 Storm Software - Sourcebook

 This code was released as part of the Sourcebook project. Sourcebook
 is maintained by Storm Software under the Apache-2.0 license, and is
 free for commercial and private use. For more information, please visit
 our licensing page at https://stormsoftware.com/licenses/projects/sourcebook.

    10| Website:                  https://stormsoftware.com
 Repository:               https://github.com/storm-software/sourcebook
 Documentation:            https://docs.stormsoftware.com/projects/sourcebook
 Contact:                  https://stormsoftware.com/contact

 SPDX-License-Identifier:  Apache-2.0

 ------------------------------------------------------------------- */

import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { access, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
// eslint-disable-next-line test/no-import-node-test -- This test runs the cursor-rules script through Node's built-in runner.
import test from "node:test";
import { promisify } from "node:util";

import {
  cursorRulesPath,
  writeCursorRules
} from "../skills/sourcebook-docs/scripts/generate-cursor-rules.mjs";
import { readSourcebookConfig } from "../skills/sourcebook-docs/scripts/read-config.mjs";

async function withWorkspace(config, run) {
  const root = await mkdtemp(join(tmpdir(), "sourcebook-rules-"));
  try {
    if (config) {
      await writeFile(
        join(root, "sourcebook.config.json"),
        JSON.stringify(config)
      );
    }
    await run(root);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

async function ruleText(root) {
  return readFile(join(root, cursorRulesPath), "utf8");
}

test("cursor rules are skipped unless cursorRules is true", async () => {
  await withWorkspace(undefined, async root => {
    assert.deepEqual(await writeCursorRules(root), { written: [] });
    await assert.rejects(access(join(root, cursorRulesPath)));
  });

  await withWorkspace(
    { cursorRules: false, docs: { type: "application", variant: "cli" } },
    async root => {
      assert.deepEqual(await writeCursorRules(root), { written: [] });
    }
  );
});

test("docs reader keeps cursorRules and rejects a non-boolean", async () => {
  await withWorkspace(
    {
      cursorRules: true,
      docs: { type: "library", packages: "packages/core" }
    },
    async root => {
      const result = await readSourcebookConfig(root, "docs");
      assert.equal(result.config.cursorRules, true);
    }
  );

  await withWorkspace(
    { cursorRules: "yes", docs: { type: "library" } },
    async root => {
      await assert.rejects(readSourcebookConfig(root, "docs"), /cursorRules/);
      await assert.rejects(writeCursorRules(root), /cursorRules/);
    }
  );
});

test("cursor rules follow the workspace type", async () => {
  await withWorkspace(
    {
      cursorRules: true,
      useLocalOutput: true,
      docs: { type: "application", variant: "cli", src: "apps/cli" }
    },
    async root => {
      assert.deepEqual(await writeCursorRules(root), {
        written: [cursorRulesPath]
      });
      const rule = await ruleText(root);
      assert.match(rule, /globs: "\*\*\/\*\.md"/);
      assert.match(rule, /one reference page per command/);
      assert.match(rule, /project directory/);
      assert.doesNotMatch(rule, /components\/<slug>\.mdx/);
    }
  );

  await withWorkspace(
    {
      cursorRules: true,
      docs: {
        type: "design-system",
        components: "src/components",
        guidelines: "design/guidelines"
      }
    },
    async root => {
      const rule = await ruleText(await written(root));
      assert.match(rule, /globs: "\*\*\/\*\.\{md,mdx\}"/);
      assert.match(rule, /components\/<slug>\.mdx/);
      assert.match(rule, /`components`: `src\/components`/);
      assert.match(rule, /guidelines\/<slug>\.mdx/);
      assert.match(rule, /`guidelines`: `design\/guidelines`/);
      assert.doesNotMatch(rule, /one reference page per command/);
    }
  );

  await withWorkspace(
    {
      displayName: "Kit",
      cursorRules: true,
      useLocalOutput: false,
      docs: [
        { type: "application", variant: "cli", src: "apps/cli" },
        { type: "design-system", components: "packages/ui" }
      ],
      blog: { articles: "blog" }
    },
    async root => {
      const rule = await ruleText(await written(root));
      assert.match(rule, /CLI and design system/);
      assert.match(rule, /one reference page per command/);
      assert.match(rule, /components\/<slug>\.mdx/);
      assert.match(rule, /workspace root/);
      assert.match(rule, /docs\/cli\/<command>\.md/);
      assert.match(rule, /docs\/design-system\/components\/<slug>\.mdx/);
      assert.match(rule, /command page under `components\/`/);
      assert.match(rule, /`blog`/);
      assert.match(rule, /in Kit/);
    }
  );
});

async function written(root) {
  await writeCursorRules(root);
  return root;
}

test("cursor rules command prints the written path", async () => {
  await withWorkspace(
    { cursorRules: true, blog: { articles: ["posts"] } },
    async root => {
      const { stdout } = await promisify(execFile)(process.execPath, [
        resolve("skills/sourcebook-docs/scripts/generate-cursor-rules.mjs"),
        root
      ]);
      assert.deepEqual(JSON.parse(stdout), { written: [cursorRulesPath] });
      assert.match(await ruleText(root), /posts/);
      assert.match(await ruleText(root), /blog workspace/);
    }
  );
});
