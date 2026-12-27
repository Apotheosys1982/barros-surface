import "./tests/integrity.mjs";
import fs from "node:fs";
import { build } from "esbuild";
const root = "dist";
fs.rmSync(root, { recursive: true, force: true });
const result = await build({
  entryPoints: ["gallery/index.jsx"],
  bundle: true,
  format: "esm",
  metafile: true,
  minify: true,
  target: "es2022",
  outdir: root,
  assetNames: "assets/[name]-[hash]",
  loader: { ".webp": "file", ".woff2": "file" },
  legalComments: "eof",
});
for (const name of Object.keys(result.metafile.inputs))
  if (!/^(gallery|node_modules|src)\//.test(name)) throw Error(name);
for (const name of ["index.html", "_headers"])
  fs.copyFileSync("gallery/" + name, root + "/" + name);
const notices = [
  "react",
  "react-dom",
  "scheduler",
  "lucide-react",
  "@fontsource-variable/inter",
].map((name) => {
  const dir = "node_modules/" + name + "/";
  return (
    name +
    "\n" +
    fs.readFileSync(
      dir + fs.readdirSync(dir).find((f) => /^LICENSE(\.\w+)?$/i.test(f)),
      "utf8",
    )
  );
});
fs.writeFileSync("dist/notices.txt", notices.join("\n\n"));
import presentPublicIdentity from "./presentation/install.mjs";
presentPublicIdentity("dist");
