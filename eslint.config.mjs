import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Registry files install into Radix and Base UI projects alike. In Base UI
  // projects the shadcn CLI rewrites every `asChild` attribute to `render`,
  // which orza's components do not take, so registry JSX must not use it.
  {
    files: ["registry/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='asChild']",
          message:
            "The shadcn CLI rewrites asChild in Base UI projects. Style the element instead, e.g. className={buttonVariants(...)}.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
