import type { BunPlugin } from "bun";

interface CopyPackagePluginOptions {
  excludeFields?: string[];
  inputFile?: string;
  outFile?: string;
}

export const CopyPackagePlugin = ({
  excludeFields = [],
  inputFile = "./package.json",
  outFile,
}: CopyPackagePluginOptions = {}) =>
  ({
    name: "copyPackagePlugin",
    async setup({ config }): Promise<void> {
      let file = await Bun.file(inputFile).json();
      file = Object.entries(file)
        .filter(([key]) => !excludeFields.includes(key))
        .reduce(
          (acc, [key, value]) => {
            acc[key] = value;
            return acc;
          },
          {} as Record<string, unknown>,
        );
      await Bun.write(
        outFile || `${config.outdir}/package.json`,
        JSON.stringify(file, null, 2),
      );
    },
  }) as BunPlugin;
