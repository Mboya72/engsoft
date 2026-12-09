// scripts/crawl.js
const { spawn, execSync } = require("child_process");

const isWin = process.platform === "win32";

function run(cmd, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, { shell: true, stdio: "inherit", ...opts });
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))
    );
  });
}

async function main() {
  console.log("\n🚀 Building site…");
  await run("next build");

  console.log("\n🌐 Starting server on port 3999…");
  const server = spawn(
    isWin ? "npx.cmd" : "npx",
    ["next", "start", "-p", "3999"],
    { shell: true, stdio: "ignore" }
  );

  // Wait for server to be ready
  console.log("⏳ Waiting for server…");
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch("http://localhost:3999");
      if (res.ok) break;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }

  try {
    console.log("\n🔍 Scraping…");
    await run("node scripts/generate-search-index.js");
  } finally {
    console.log("\n🛑 Stopping server…");
    if (isWin) {
      try {
        execSync("taskkill /F /T /PID " + server.pid, { stdio: "ignore" });
      } catch {
        /* already dead */
      }
    } else {
      server.kill("SIGTERM");
    }
  }

  console.log("\n✨ Done.\n");
}

main().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});