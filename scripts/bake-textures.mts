// Précompile les textures « soie » Three.js en WebP légers (éco-conception)
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { silkFragment, silkTones, silkVariants, silkVertex } from "../src/components/three/silk-shader.ts";

const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = path.resolve("public/textures");
const threeDir = path.resolve("node_modules/three/build");
fs.mkdirSync(out, { recursive: true });

const html = `<!doctype html><canvas id="c"></canvas><script type="module">
import * as THREE from "/three.module.js";
THREE.ColorManagement.enabled = false;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("c"), preserveDrawingBuffer: true });
const uniforms = { uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uSeed: { value: 0 }, uAngle: { value: 0 }, uStrands: { value: 40 },
  uShadow: { value: new THREE.Color() }, uBase: { value: new THREE.Color() }, uLight: { value: new THREE.Color() } };
const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, vertexShader: ${JSON.stringify(silkVertex)}, fragmentShader: ${JSON.stringify(silkFragment)} }));
const scene = new THREE.Scene(); scene.add(mesh);
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
window.bake = (w, h, tone, v, quality) => {
  renderer.setSize(w, h, false);
  uniforms.uRes.value.set(w, h); uniforms.uSeed.value = v.seed; uniforms.uAngle.value = v.angle; uniforms.uStrands.value = v.strands; uniforms.uTime.value = v.seed * 10;
  uniforms.uShadow.value.set(tone.shadow); uniforms.uBase.value.set(tone.base); uniforms.uLight.value.set(tone.light);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL("image/webp", quality);
};
window.ready = true;
</script>`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--use-angle=metal", "--enable-webgl"] });
const page = await browser.newPage();
await page.setRequestInterception(true);
page.on("request", (r) => {
  const url = new URL(r.url());
  if (url.pathname.endsWith(".js")) return r.respond({ contentType: "text/javascript", body: fs.readFileSync(path.join(threeDir, url.pathname)) });
  return r.respond({ contentType: "text/html", body: html });
});
await page.goto("http://bake.local/");
await page.waitForFunction("window.ready === true");

const save = async (name: string, w: number, h: number, tone: object, v: object, q = 0.8) => {
  const data: string = await page.evaluate((w, h, t, v, q) => (window as unknown as { bake: (...a: unknown[]) => string }).bake(w, h, t, v, q), w, h, tone, v, q);
  fs.writeFileSync(path.join(out, `${name}.webp`), Buffer.from(data.split(",")[1], "base64"));
};

for (const [key, tone] of Object.entries(silkTones)) {
  if (key === "hero") continue;
  for (const v of silkVariants) await save(`${key}-${v.suffix}`, 800, 1000, tone, v);
}
await save("hero", 1920, 1080, silkTones.hero, silkVariants[0], 0.82);
await save("hero-mobile", 900, 1400, silkTones.hero, silkVariants[0], 0.82);
await browser.close();
console.log(`Textures écrites dans ${out}`);
