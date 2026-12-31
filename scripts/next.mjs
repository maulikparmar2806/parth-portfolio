import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextArgs = [require.resolve("next/dist/bin/next"), ...process.argv.slice(2)];
const nodeMajor = process.versions.node.split(".")[0];
const args = nodeMajor === "24"
  ? nextArgs
  : [
      process.env.npm_execpath,
      "exec",
      "--yes",
      "--prefer-offline",
      "--package=node@24",
      "--",
      "node",
      ...nextArgs,
    ];

if (!args[0]) {
  console.error("Use npm run dev or npm run build to start this project on Node.js 24.");
  process.exit(1);
}

if (nodeMajor !== "24") {
  console.log(`Using Node.js 24 for Next.js (current shell: Node.js ${process.versions.node}).`);
}

const child = spawn(process.execPath, args, { stdio: "inherit" });
child.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
