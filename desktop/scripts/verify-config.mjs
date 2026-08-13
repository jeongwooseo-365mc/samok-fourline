import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));

const [desktop, android, capability, packageJson, androidPolicy, icon] = await Promise.all([
  readJson("../src-tauri/tauri.conf.json"),
  readJson("../src-tauri/tauri.android.conf.json"),
  readJson("../src-tauri/capabilities/desktop-shortcuts.json"),
  readJson("../package.json"),
  readFile(new URL("./configure-android.mjs", import.meta.url), "utf8"),
  readFile(new URL("../app-icon.svg", import.meta.url), "utf8"),
]);

const appUrl = new URL(desktop.app.windows[0].url);
assert.equal(appUrl.protocol, "https:");
assert.equal(appUrl.hostname, "samok-fourline.exact-dove-3008.chatgpt.site");
assert.equal(desktop.identifier, "com.sainomok.fourmanomok");
assert.equal(desktop.version, "0.1.1");
assert.equal(packageJson.version, desktop.version);
assert.equal(desktop.app.withGlobalTauri, true);
assert.equal(android.app.withGlobalTauri, false);
assert.equal(desktop.app.windows[0].fullscreen, true);
assert.equal(android.bundle.android.minSdkVersion, 24);
assert.equal(android.bundle.android.versionCode, 1002);
assert.deepEqual(capability.windows, ["main"]);
assert.deepEqual(capability.platforms, ["macOS", "windows"]);
assert.deepEqual(capability.remote.urls, [`${appUrl.origin}/*`]);
assert.deepEqual(capability.permissions.sort(), [
  "core:window:allow-close",
  "core:window:allow-is-fullscreen",
  "core:window:allow-set-fullscreen",
]);
assert.match(packageJson.scripts["prepare:icons"], /app-icon\.svg/);
assert.match(androidPolicy, /sensorLandscape/);
assert.match(androidPolicy, /adjustPan/);
assert.match(icon, /^<svg[\s\S]*사인오목/);

console.log(`Verified Tauri wrapper for ${appUrl.origin}`);
