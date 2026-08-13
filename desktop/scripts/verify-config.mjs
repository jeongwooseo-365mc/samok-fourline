import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));

const [desktop, android, packageJson, androidPolicy, icon] = await Promise.all([
  readJson("../src-tauri/tauri.conf.json"),
  readJson("../src-tauri/tauri.android.conf.json"),
  readJson("../package.json"),
  readFile(new URL("./configure-android.mjs", import.meta.url), "utf8"),
  readFile(new URL("../app-icon.svg", import.meta.url), "utf8"),
]);

const appUrl = new URL(desktop.app.windows[0].url);
assert.equal(appUrl.protocol, "https:");
assert.equal(appUrl.hostname, "samok-fourline.exact-dove-3008.chatgpt.site");
assert.equal(desktop.identifier, "com.sainomok.fourmanomok");
assert.equal(android.bundle.android.minSdkVersion, 24);
assert.ok(Number.isInteger(android.bundle.android.versionCode));
assert.match(packageJson.scripts["prepare:icons"], /app-icon\.svg/);
assert.match(androidPolicy, /sensorLandscape/);
assert.match(androidPolicy, /adjustPan/);
assert.match(icon, /^<svg[\s\S]*사인오목/);

console.log(`Verified Tauri wrapper for ${appUrl.origin}`);
