import type { BuildConfig } from "bun";
import Dts from "bun-plugin-dts";
import { CopyPackagePlugin } from "./src/index";

const defaultBuildConfig: BuildConfig = {
  entrypoints: ["./src/index.ts"],
  outdir: "./dist/src",
};

await Promise.all([
  Bun.build({
    ...defaultBuildConfig,
    plugins: [
      CopyPackagePlugin({
        excludeFields: ["devDependencies", "scripts", "publishConfig"],
        outFile: `./dist/package.json`,
      }),
      Dts(),
    ],
    format: "esm",
    naming: "[dir]/[name].js",
  }),
]);
