import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import net from "node:net";
import { join } from "node:path";

/**
 * Reserves an unused ephemeral TCP port on loopback.
 */
export function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        server.close(() => reject(new Error("Could not determine free port")));
        return;
      }
      const { port } = addr;
      server.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

async function waitForServer(url: string, timeoutMs = 25_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { redirect: "manual" });
      if (response.status >= 200 && response.status < 500) {
        return;
      }
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

function stopProcessTree(proc: ChildProcess): void {
  if (!proc.pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(proc.pid), "/t", "/f"], { stdio: "ignore" });
  } else {
    proc.kill("SIGTERM");
  }
}

/**
 * Starts the built Next.js production server on a free port, invokes `task`, and tears down cleanly.
 */
export async function withNextServer<T>(
  readyPath: string,
  task: (baseUrl: string) => Promise<T>
): Promise<T> {
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = join(process.cwd(), "node_modules/next/dist/bin/next");

  const serverProc = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, PORT: String(port) },
  });

  let stderrTail = "";
  serverProc.stderr?.on("data", (chunk: Buffer) => {
    stderrTail = (stderrTail + chunk.toString("utf8")).slice(-2000);
  });

  try {
    await waitForServer(`${baseUrl}${readyPath}`);
    return await task(baseUrl);
  } catch (error) {
    if (stderrTail.trim()) {
      console.error("[next start stderr]\n" + stderrTail.trim());
    }
    throw error;
  } finally {
    stopProcessTree(serverProc);
  }
}
