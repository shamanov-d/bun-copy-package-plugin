# Bun Copy package Plugin

Простой и эффективный плагин для копирования и обработки `package.json` во время сборки с Bun.

[Github Repo](https://github.com/shamanov-d/bun-copy-package-plugin)

## Setup

```bash
bun i bun-copy-package-plugin
```

## Use

```typescript
import { VersionPlugin } from "bun-copy-package-plugin";

Bun.build({
  entrypoints: ["src/index.ts"],
  outdir: "dist",
  plugins: [
    VersionPlugin({
      excludeFields: [
        "devDependencies",
        "scripts",
      ],
    }),
  ],
});
```
