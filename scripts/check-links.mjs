import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "src/content/site-content.ts"), "utf8");
const urls = [...new Set(source.match(/https:\/\/[^"'\s)]+/g) ?? [])].sort();

const controllerFor = () => {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 15_000).unref();
  return controller;
};

async function request(url, method) {
  const controller = controllerFor();
  return fetch(url, {
    method,
    redirect: "follow",
    signal: controller.signal,
    headers: { "user-agent": "Le-Minh-Long-Portfolio-Link-Check/1.0" },
  });
}

async function check(url) {
  let response = await request(url, "HEAD");
  if (response.status === 405 || response.status === 501) {
    response = await request(url, "GET");
  }

  const botProtected = new URL(url).hostname.endsWith("linkedin.com") && response.status === 999;
  const reachable = (response.status >= 200 && response.status < 400) || botProtected;
  return { url, status: response.status, reachable, botProtected };
}

const results = await Promise.all(
  urls.map(async (url) => {
    try {
      return await check(url);
    } catch (error) {
      return {
        url,
        status: "ERR",
        reachable: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }),
);

for (const result of results) {
  const suffix = result.botProtected ? " (bot-protected, URL resolved)" : "";
  console.log(`${result.reachable ? "PASS" : "FAIL"} ${result.status} ${result.url}${suffix}`);
}

if (results.some((result) => !result.reachable)) process.exitCode = 1;
