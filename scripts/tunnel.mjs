// Publishes the site on a temporary public address via a Cloudflare Quick Tunnel.
//
//   npm run tunnel              → build + start + tunnel
//   npm run tunnel -- --no-build → reuse the last build (previews point to the old address)
//
// No Cloudflare account needed. The address (https://xxxx.trycloudflare.com)
// changes on every run and dies when you press Ctrl+C. The site stays noindex.
import { spawn } from "node:child_process";
import net from "node:net";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
// Dedicated port, so it never clashes with `npm run dev` on 3000.
const port = process.env.PORT ?? "3210";
const skipBuild = process.argv.includes("--no-build");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const children = [];

function run(cmd, args, opts = {}) {
  const child = spawn(cmd, args, { cwd: root, stdio: "inherit", ...opts });
  children.push(child);
  return child;
}

function stopAll(code = 0) {
  for (const c of children) if (c.exitCode === null) c.kill();
  process.exit(code);
}
process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));

function startTunnel() {
  return new Promise((resolve, reject) => {
    const cf = run(
      "cloudflared",
      ["tunnel", "--no-autoupdate", "--url", `http://localhost:${port}`],
      { stdio: ["ignore", "pipe", "pipe"] },
    );
    const onData = (buf) => {
      const m = buf.toString().match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
      if (m) resolve(m[0]);
    };
    cf.stdout.on("data", onData);
    cf.stderr.on("data", onData);
    cf.on("error", (e) =>
      reject(new Error(`cloudflared non trovato o non avviabile: ${e.message}`)),
    );
    cf.on("exit", (code) => reject(new Error(`cloudflared terminato (codice ${code})`)));
    setTimeout(() => reject(new Error("Nessun indirizzo dal tunnel entro 60 s")), 60_000);
  });
}

function portIsFree(p) {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.once("error", () => resolve(false));
    srv.once("listening", () => srv.close(() => resolve(true)));
    srv.listen(Number(p));
  });
}

async function waitForServer(p, timeoutMs = 60_000) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    try {
      const res = await fetch(`http://localhost:${p}/it`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`il server non risponde sulla porta ${p}`);
}

function waitFor(child) {
  return new Promise((resolve, reject) =>
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`build fallita (${code})`)))),
  );
}

try {
  if (!(await portIsFree(port))) {
    throw new Error(`la porta ${port} è già occupata: chiudi l'altro processo o usa PORT=xxxx`);
  }
  console.log("› Avvio Cloudflare Quick Tunnel…");
  const url = await startTunnel();
  const env = { ...process.env, SITE_URL: url };

  if (!skipBuild) {
    console.log(`› Build con SITE_URL=${url}`);
    await waitFor(run(process.execPath, [nextBin, "build"], { env }));
  }

  const server = run(process.execPath, [nextBin, "start", "-p", port], { env });
  server.on("exit", (code) => {
    console.error(`✖ server terminato (codice ${code}): chiudo il tunnel`);
    stopAll(1);
  });
  await waitForServer(port);
  console.log(`\n  ✔ Sito pubblico (temporaneo): ${url}\n    Ctrl+C per chiudere tunnel e server.\n`);
} catch (e) {
  console.error(`✖ ${e.message}`);
  stopAll(1);
}
