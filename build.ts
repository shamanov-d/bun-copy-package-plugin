import { CopyPackagePlugin } from "./src/index";

CopyPackagePlugin({
  excludeFields: ["devDependencies", "scripts", "publishConfig"],
  outFile: `./dist/package.json`,
}).setup({} as any);
