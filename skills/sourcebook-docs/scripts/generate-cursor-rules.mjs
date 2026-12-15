import{t as e}from"./load-config-zgNny1Ka.mjs";import{mkdir as t,writeFile as n}from"node:fs/promises";import{dirname as r,join as i}from"node:path";const a=`.cursor/rules/docs-location.mdc`,o={cli:{label:`CLI`,tree:[`<command>.md`,`guides/<flow>.md`],sample:`<command>.md`,notes:[`Write one reference page per command or command group.`,"Put the synopsis, arguments, options, and one runnable example in a bash fence. Use `<placeholder>` for required values and `[optional]` for optional ones.","Set `documentType` to `reference` on command pages.","Use `.md` unless a page needs a live block."]},web:{label:`web application`,tree:[`getting-started.md`,`<route-or-flow>.md`,`guides/<flow>.md`],sample:`getting-started.md`,notes:[`Organize pages by route. Name the URL path for each entry point.`]},mobile:{label:`mobile application`,tree:[`getting-started.md`,`<screen-or-flow>.md`,`guides/<flow>.md`],sample:`getting-started.md`,notes:[`Organize pages by screen and the navigation between them.`]},desktop:{label:`desktop application`,tree:[`getting-started.md`,`<window-or-flow>.md`,`guides/<flow>.md`],sample:`getting-started.md`,notes:[`Organize pages by window, menu, and installer.`]},service:{label:`service`,tree:[`getting-started.md`,`<endpoint-or-job>.md`,`guides/<flow>.md`],sample:`getting-started.md`,notes:[`Write for operators and integrators. Give each endpoint group, topic, or job its own page.`]}},s=[`components/<slug>.mdx`,`components/covers/<slug>-cover.svg`,`blocks/<slug>.mdx`,`layouts/<slug>.mdx`,`tokens/`,`fonts/`,`icons/`,`illustrations/`,`guidelines/<slug>.mdx`,`guides/<flow>.md`];function c(e,t){return typeof e==`string`?[`\`${t}\`: \`${e}\``]:Array.isArray(e)&&e.every(e=>typeof e==`string`)?[`\`${t}\`: ${e.map(e=>`\`${e}\``).join(`, `)}`]:[]}function l(e,t){let n=(e.variant?o[e.variant]:void 0)??{label:e.variant?`${e.variant} application`:`application`,tree:[`getting-started.md`,`<feature>.md`,`guides/<flow>.md`],sample:`getting-started.md`,notes:[e.variant?`This application is a \`${e.variant}\`. Treat that as its delivery target, using the closest of web, mobile, desktop, cli, or service.`:`Infer the closest of web, mobile, desktop, cli, or service from the source, and follow that shape.`]},r=[...n.notes];return`backend`in e&&e.backend&&`frontend`in e&&e.frontend&&r.push(`Document the frontend and the backend in this same tree. Do not create a second output directory for the backend.`),{label:n.label,outputPath:e.outputPath??`docs`,useLocalOutput:t,sources:[...c(`src`in e?e.src:void 0,`src`),...c(`backend`in e?e.backend:void 0,`backend`),...c(`frontend`in e?e.frontend:void 0,`frontend`)],tree:[...n.tree],notes:r,sample:n.sample}}function u(e,t){return{label:`library`,outputPath:e.outputPath??`docs`,useLocalOutput:t,sources:c(e.packages,`packages`),tree:[`installation.md`,`quick-start.md`,`configuration.md`,`api-reference.md`,`troubleshooting.md`,`guides/<flow>.md`],notes:["Add `troubleshooting.md` only when contributor troubleshooting does not fit the other pages.",t?`When several packages are configured, write this tree in each package directory.`:`When several packages are configured, put each package in its own subdirectory of this output path.`],sample:`installation.md`}}function d(e,t){return{label:`design system`,outputPath:e.outputPath??`docs`,useLocalOutput:t,sources:[...c(e.tokens,`tokens`),...c(e.fonts,`fonts`),...c(e.icons,`icons`),...c(e.illustrations,`illustrations`),...c(e.components,`components`),...c(e.blocks,`blocks`),...c(e.layouts,`layouts`),...c(e.guidelines,`guidelines`)],tree:s,notes:["Component, block, and layout slugs are the export name in kebab-case (`DatePicker` becomes `date-picker`).","Guideline slugs are the topic in kebab-case, such as `color-usage` or `content-style`.","Write component, block, layout, token, font, icon, illustration, and guideline pages as `.mdx`.",`Skip a category directory when the source has nothing for it.`],sample:`components/<slug>.mdx`}}function f(e,t){switch(e.type){case`application`:return l(e,t);case`library`:return u(e,t);case`design-system`:return d(e,t)}}function p(e){return e.flatMap(e=>e.docs?(Array.isArray(e.docs)?e.docs:[e.docs]).map(t=>f(t,e.useLocalOutput!==!1)):[])}function m(e){if(e.some(e=>e.blog))return[...new Set(e.flatMap(e=>{let t=e.blog?.articles;return t?Array.isArray(t)?t:[t]:[]}))]}function h(e,t){let n=t.map((e,n)=>`${n===t.length-1?`└──`:`├──`} ${e}`);return["```",`${e.replace(/\/$/,``)}/`,...n,"```"].join(`
`)}function g(e){return e===`CLI`?`cli`:e===`design system`?`design-system`:e.toLowerCase().replaceAll(` `,`-`)}function _(e,t){let n=e.outputPath.replace(/\/$/,``);return t?`${n}/${t}`:n}function v(e,t){return t?`Write these pages in the project directory that contains the sources, under \`${e}/\`.`:`Write these pages under \`${e}/\` at the workspace root.`}function y(e){return e.length===0?`workspace`:e.length===1?e[0]??`workspace`:`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`}function b(e){let t=p(e),n=m(e),r=t.map(e=>e.label),i=t.length?y(r):`blog`,a=t.some(e=>e.label===`design system`)?`**/*.{md,mdx}`:`**/*.md`,o=[...new Set(e.map(e=>e.displayName).filter(Boolean))],s=o.length===1?` in ${o[0]}`:``,c=JSON.stringify(`Where to place generated documentation for a ${i} workspace`);if(!t.length&&n===void 0)return`---
description: "Where to place generated documentation"
globs: "**/*.md"
alwaysApply: false
---

# Documentation pages

\`cursorRules\` is enabled${s} and this workspace has no docs or blog targets. Do not invent a documentation tree.
`;if(!t.length&&n)return`---
description: ${c}
globs: "**/*.md"
alwaysApply: false
---

# Documentation pages

Generated from \`sourcebook.config\` for a blog workspace${s}. Re-run the Sourcebook cursor-rules script after that config changes.

${n.length?`Edit articles only in these paths:\n\n${n.map(e=>`- \`${e}\``).join(`
`)}\n\n`:`No article path is configured. Do not invent a blog directory. Edit only articles that already exist.

`}Do not move articles into a docs output directory. Article front matter needs \`title\`, \`description\`, and \`summary\`.
`;let l=/* @__PURE__ */ new Map,u=t.map(e=>{let n=!e.useLocalOutput&&t.filter(t=>!t.useLocalOutput&&t.outputPath===e.outputPath).length>1,i=(l.get(e.label)??0)+1;l.set(e.label,i);let a=r.filter(t=>t===e.label).length,o=_(e,n?`${g(e.label)}${a>1?`-${i}`:``}`:void 0),s=e.label.replace(/^./,e=>e.toUpperCase()),c=e.sources.length?e.sources.map(e=>`- ${e}`).join(`
`):`- No source path is configured. Find the project in the workspace, then use the output directory below.`;return{root:o,body:[`## ${a>1?`${s} (\`${o}\`)`:s}`,``,`Sources:`,``,c,``,v(o,e.useLocalOutput),``,h(o,e.tree),``,...e.notes.map(e=>`- ${e}`)].join(`
`)}}),d=[`Put a documentation page at the workspace root.`,`Put a page outside the output directories above.`];t.length>1&&d.push(`Move a page from one section into another section's tree.`),r.includes(`CLI`)&&r.includes(`design system`)&&d.push("Put a design-system page under a command path, or a command page under `components/`.");let f=n?[`## Blog`,``,n.length?`Edit articles only in these paths:`:`No article path is configured. Do not invent a blog directory. Edit only articles that already exist.`,``,...n.map(e=>`- \`${e}\``),``,"Do not move articles into a docs output directory. Article front matter needs `title`, `description`, and `summary`."].join(`
`):``,b=u.map((e,n)=>{let r=t[n];return`${r?.useLocalOutput?`<project>/`:``}${e.root}/${r?.sample}`});return`---
description: ${c}
globs: "${a}"
alwaysApply: false
---

# Documentation pages

Generated from \`sourcebook.config\` for a ${i} workspace${s}. Re-run the Sourcebook cursor-rules script after that config changes.

Write documentation only in the directories below. Use kebab-case file names.

Docs pages start with YAML front matter: \`title\`, \`description\`, and \`documentType\` (\`getting-started\`, \`tutorial\`, \`concept\`, \`recipe\`, or \`reference\`). Set all three. Add \`tags\` only when the page has earned them.

Guides go in \`guides/<flow>.md\` under the same output directory. Their front matter also includes \`audience\` and \`perspective\` (\`under-the-hood\` or \`hands-on\`). The \`guides\` directory makes the compiler treat the file as a guide.

Do not add YAML front matter to \`README.md\` or to architecture decision records.

${u.map(e=>e.body).join(`

`)}
${f?`\n${f}\n`:``}
## Do not

${d.map(e=>`- ${e}`).join(`
`)}

## Examples

Bad:

\`\`\`
page.md
src/content/docs/page.mdx
\`\`\`

Good:

\`\`\`
${b.join(`
`)}
\`\`\`
`}async function x(o=process.cwd()){let s,c;try{({workspace:s,entries:c}=await e(o))}catch(e){if(e instanceof Error&&e.message.startsWith(`No sourcebook.config file found`))return{written:[]};throw e}if(!c.length)return{written:[]};let l=i(s,a);return await t(r(l),{recursive:!0}),await n(l,b(c)),{written:[a]}}if(import.meta.main)try{process.stdout.write(`${JSON.stringify(await x(process.argv[2]))}\n`)}catch(e){process.stderr.write(`Sourcebook: ${e instanceof Error?e.message:String(e)}\n`),process.exitCode=1}export{a as cursorRulesPath,b as renderCursorRules,x as writeCursorRules};