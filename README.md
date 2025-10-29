# Bun Copy package Plugin

<p align="center">
<a href="https://www.npmjs.com/package/bun-filter-package-plugin"><img src="https://img.shields.io/npm/v/bun-filter-package-plugin.svg?style=flat-square" alt="NPM version"></a>
<a href="https://www.npmjs.com/package/bun-filter-package-plugin"><img src="https://img.shields.io/npm/dt/bun-filter-package-plugin.svg?style=flat-square" alt="NPM downloads"></a>
</p>

Простой и эффективный плагин для копирования и обработки `package.json` во время сборки с Bun.

[Github Repo](https://github.com/shamanov-d/bun-filter-package-plugin)

## Setup

```bash
bun i bun-filter-package-plugin
```

## Use

```typescript
import { VersionPlugin } from "bun-filter-package-plugin";

Bun.build({
  entrypoints: ["src/index.ts"],
  outdir: "dist",
  plugins: [
    VersionPlugin({
      excludeFields: ["devDependencies", "scripts"],
    }),
  ],
});
```
