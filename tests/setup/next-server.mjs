import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import net from "node:net";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const HOST = "127.0.0.1";
const SERVER_START_TIMEOUT_MS = 30_000;
const SERVER_STOP_TIMEOUT_MS = 5_000;
const POLL_INTERVAL_MS = 150;

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, HOST, () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(port);
      });
    });
  });
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function killProcessTree(child, signal) {
  if (!child.pid) {
    return;
  }

  try {
    if (process.platform !== "win32") {
      process.kill(-child.pid, signal);
    } else {
      child.kill(signal);
    }
  } catch (error) {
    if (error.code !== "ESRCH") {
      throw error;
    }
  }
}

async function stopServer(child) {
  if (child.exitCode !== null || child.signalCode !== null) {
    return;
  }

  const exitPromise = new Promise((resolve) => {
    child.once("exit", resolve);
  });

  killProcessTree(child, "SIGTERM");

  const forcedKillTimer = setTimeout(() => {
    killProcessTree(child, "SIGKILL");
  }, SERVER_STOP_TIMEOUT_MS);
  forcedKillTimer.unref();

  try {
    await exitPromise;
  } finally {
    clearTimeout(forcedKillTimer);
  }
}

async function waitForServer(baseUrl, child, getLogs) {
  const deadline = Date.now() + SERVER_START_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(
        `O servidor Next.js encerrou antes de ficar pronto (code=${child.exitCode}, signal=${child.signalCode}).\n${getLogs()}`,
      );
    }

    try {
      const response = await fetch(`${baseUrl}/__vitest_ready__`, {
        signal: AbortSignal.timeout(1000),
      });
      await response.body?.cancel();
      return;
    } catch {
      await delay(POLL_INTERVAL_MS);
    }
  }

  throw new Error(
    `Tempo esgotado aguardando o servidor Next.js em ${baseUrl}.\n${getLogs()}`,
  );
}

export async function setup(project) {
  const port = await getAvailablePort();
  const baseUrl = `http://${HOST}:${port}`;
  let logs = "";

  const serverProcess = spawn(
    process.execPath,
    [nextBin, "start", "-H", HOST, "-p", String(port)],
    {
      cwd: process.cwd(),
      detached: process.platform !== "win32",
      env: {
        ...process.env,
        NODE_ENV: "production",
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  serverProcess.stdout?.on("data", (chunk) => {
    logs += chunk.toString();
  });
  serverProcess.stderr?.on("data", (chunk) => {
    logs += chunk.toString();
  });

  try {
    await waitForServer(baseUrl, serverProcess, () => logs);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return async () => {
    await stopServer(serverProcess);
  };
}
