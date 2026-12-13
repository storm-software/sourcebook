#!/usr/bin/env zx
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


import { $ } from "zx";

await $`pnpm update-storm`;
await $`pnpm install`;
await $`pnpm exec cyclone-ui update-components --cwd packages/ui`;
await $`pnpm install`;
await $`pnpm dlx skills update cyclone-ui-nextjs cyclone-ui-setup --project --yes`;
