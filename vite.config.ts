import { defineConfig, type Plugin } from "vite";

function inlineAppCode(): Plugin {
  return {
    name: "inline-app-code",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const html = bundle["index.html"];
        if (html?.type !== "asset" || typeof html.source !== "string") {
          this.error("Missing built index.html");
        }

        const scriptTag = /<script\b[^>]*\bsrc="\.\/([^"]+)"[^>]*><\/script>/;
        const styleTag = /<link\b[^>]*\brel="stylesheet"[^>]*\bhref="\.\/([^"]+)"[^>]*>/;
        const scriptPath = html.source.match(scriptTag)?.[1];
        const stylePath = html.source.match(styleTag)?.[1];
        const script = scriptPath && bundle[scriptPath];
        const style = stylePath && bundle[stylePath];
        if (
          !scriptPath ||
          !stylePath ||
          !script ||
          script.type !== "chunk" ||
          script.imports.length ||
          script.dynamicImports.length ||
          !style ||
          style.type !== "asset" ||
          typeof style.source !== "string"
        ) {
          this.error("The offline build needs one self-contained script and one stylesheet");
        }

        const code = script.code.replace(/<\/script/gi, "<\\/script");
        const css = style.source.replace(/<\/style/gi, "\\3C /style");
        html.source = html.source
          .replace(scriptTag, "")
          .replace(styleTag, () => `<style>${css}</style>`)
          .replace("</body>", () => `    <script>${code}</script>\n  </body>`);
        delete bundle[scriptPath];
        delete bundle[stylePath];
      },
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [inlineAppCode()],
  build: {
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: {
      output: {
        format: "iife",
        // Keep both code files beside index.html so their asset URLs survive inlining.
        entryFileNames: "quiz.js",
        assetFileNames: ({ names }) =>
          names.some((name) => name.endsWith(".css"))
            ? "[name][extname]"
            : "assets/[name][extname]",
      },
    },
  },
});
