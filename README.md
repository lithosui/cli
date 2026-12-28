# @lithosui/cli

A zero-dependency, library-agnostic component-registry CLI powering `lithosui/Lithos_UI` and reusable by any external UI library or project.

## Features
- **Zero runtime dependencies** — uses only Node.js built-ins (`node >= 20`).
- **Config-driven** — custom config filename, registry URL, aliases, and import-rewriting rules.
- **Programmatic API** — embed directly inside your library via `createCli(options)`.
- **Remote or local `registry.json`** — decouple CLI releases from component additions.

## Usage (Standalone)

```bash
npx @lithosui/cli init
npx @lithosui/cli add button card
npx @lithosui/cli build-registry
```

## Integration (For UI Libraries)

```ts
#!/usr/bin/env node
import process from 'node:process'
import { createCli } from '@lithosui/cli'

const cli = createCli({
  name: 'my-ui',
  configFile: 'my-ui.json',
  defaultRegistryUrl: 'https://raw.githubusercontent.com/org/my-ui/main/registry.json',
  defaultAliases: {
    components: './src/components/ui',
    utils: './src/utils',
  },
  importRules: [
    { from: '../../utils/', to: '@utils/' },
  ],
})

cli.run(process.argv.slice(2)).catch((err) => {
  console.error(err)
  process.exit(1)
})
```
