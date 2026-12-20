// Runs after `react-scripts build`. The site is rendered in the browser, so without this the hero
// photos are only requested after the JavaScript has downloaded and run. This script puts into
// build/index.html (1) preload hints for the hero images and (2) a static copy of the first screen
// inside #root, which React replaces once it starts. Same look, so the swap is invisible.
const fs = require("fs");
const path = require("path");

const build = path.join(__dirname, "..", "build");
const manifest = JSON.parse(fs.readFileSync(path.join(build, "asset-manifest.json"), "utf8")).files;
const ph = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "src", "assets", "hero", "placeholders.json"), "utf8"));
const file = (name) => {
  const hit = manifest[`static/media/${name}`];
  if (!hit) throw new Error(`asset-manifest has no ${name}`);
  return hit;
};
const set = (base, ext, widths) => widths.map((w) => `${file(`${base}-${w}.${ext}`)} ${w}w`).join(", ");

// The two social icons are small enough that the build inlines them, so read them from src.
const icon = (name) => `data:image/png;base64,${fs.readFileSync(path.join(__dirname, "..", "src", "assets", "images", name)).toString("base64")}`;

const bg = (ext) => set("landscape", ext, [800, 1600]);
const me = (ext) => set("profile", ext, [288, 576]);

const font = file("nunito-latin-wght-normal.woff2");
// The cascade waits for the font (or 1.5 s at most), so it is played on visible text instead of
// running while the text is still hidden. React renders only after it has started (src/index.js).
const go = `<script>window.__heroReady=new Promise(function(r){var d=0;function f(){if(d)return;d=1;window.__heroT=performance.now();document.documentElement.setAttribute("data-go","");r()}try{document.fonts.load('400 1em "Nunito Variable"').then(f,f)}catch(e){f()}setTimeout(f,1500)})</script>`;
const preload = [
  go,
  `<link rel="preload" as="font" type="font/woff2" href="${font}" crossorigin>`,
  `<link rel="preload" as="image" type="image/avif" imagesrcset="${bg("avif")}" imagesizes="100vw" fetchpriority="high">`,
  `<link rel="preload" as="image" type="image/avif" imagesrcset="${me("avif")}" imagesizes="200px">`,
].join("");

const css = `
#root[data-shell] .s{box-sizing:border-box;position:relative;overflow-x:clip;display:flex;align-items:center;justify-content:center;min-height:100vh;min-height:100svh;padding:clamp(4rem,9vw,7rem) clamp(1.25rem,5vw,3.125rem) calc(clamp(4rem,9vw,7rem) + 3rem);background:#262626;color:#fff;font-family:"Nunito Variable","Nunito",system-ui,sans-serif;line-height:1.6}
#root[data-shell] .s *{box-sizing:border-box;margin:0;padding:0}
#root[data-shell] .bd{position:absolute;inset:0;clip-path:inset(0);background:url("${ph.landscape}") center/cover}
#root[data-shell] .bd img{position:fixed;inset:0;width:100%;height:100%;object-fit:cover}
#root[data-shell] .sc{position:absolute;inset:0;background:rgba(0,0,0,.7)}
#root[data-shell] .c{position:relative;width:100%;max-width:44rem;display:flex;flex-direction:column;align-items:center;gap:3rem;text-align:center}
#root[data-shell] .g{display:flex;flex-direction:column;align-items:center;gap:1.5rem;width:100%}
#root[data-shell] .t{display:flex;flex-direction:column;align-items:center;gap:.75rem;width:100%}
#root[data-shell] .pt{width:12.5rem;height:12.5rem;overflow:hidden;border-radius:50%;background:url("${ph.portrait}") center/cover}
#root[data-shell] .pt img{width:100%;height:100%;object-fit:cover;filter:grayscale(10%)}
#root[data-shell] h1{font-size:clamp(2.25rem,1.6rem + 2.8vw,3.25rem);font-weight:400;line-height:1.15;letter-spacing:-.005em}
#root[data-shell] .ln{width:100%;max-width:37.5rem;height:2px;background:#fff}
#root[data-shell] .r{font-size:clamp(1.4rem,1.2rem + 1vw,2rem);font-weight:300;line-height:1.25;letter-spacing:.01em}
#root[data-shell] .tg{display:flex;flex-wrap:wrap;justify-content:center;gap:.25rem 1rem;list-style:none;color:rgba(255,255,255,.86);font-size:clamp(1rem,.96rem + .2vw,1.125rem);letter-spacing:.06em}
#root[data-shell] .tg li+li::before{content:"·";margin-right:1rem}
#root[data-shell] .so{display:flex;justify-content:center;gap:1.5rem}
#root[data-shell] .so span{display:block;width:3.125rem;height:3.125rem;overflow:hidden;border-radius:50%}
#root[data-shell] .so img{width:100%;height:100%}
@keyframes ru{from{opacity:0;transform:translateY(100px)}to{opacity:1;transform:translateY(0)}}
@keyframes sl{from{opacity:0;transform:scaleX(0)}to{opacity:1;transform:scaleX(1)}}
#root[data-shell] .a{animation:ru 1s cubic-bezier(0,1.02,.5,1) both;animation-play-state:paused}
#root[data-shell] .ln{transform-origin:center;animation:sl .8s cubic-bezier(.16,1,.3,1) .7s both;animation-play-state:paused}
html[data-go] #root[data-shell] .a,html[data-go] #root[data-shell] .ln{animation-play-state:running}
@media (prefers-reduced-motion:reduce){#root[data-shell] .a,#root[data-shell] .ln{animation:none}}
#root[data-shell] .bt{display:inline-flex;align-items:center;justify-content:center;min-height:3.25rem;padding:1.5rem 3rem;border-radius:50px;background:#fff;color:#262626;box-shadow:0 3px 6px #00000029;font-size:clamp(1.15rem,1.05rem + .5vw,1.5rem);font-weight:400;letter-spacing:.16em;line-height:1.2;text-decoration:none}
`.replace(/\n/g, "");

const shell = `<style>body{margin:0;background:#262626}${css}</style>
<div class="s"><picture class="bd"><source type="image/avif" srcset="${bg("avif")}" sizes="100vw"><source type="image/webp" srcset="${bg("webp")}" sizes="100vw"><img src="${file("landscape-1600.jpg")}" srcset="${bg("jpg")}" sizes="100vw" alt="" width="1600" height="1027" fetchpriority="high"></picture><div class="sc"></div>
<div class="c"><div class="g"><picture class="pt a" style="animation-delay:0s"><source type="image/avif" srcset="${me("avif")}" sizes="200px"><source type="image/webp" srcset="${me("webp")}" sizes="200px"><img src="${file("profile-576.jpg")}" srcset="${me("jpg")}" sizes="200px" alt="Portrait of Víctor Nicolás" width="288" height="288"></picture>
<div class="t"><h1 class="a" style="animation-delay:.1s">Víctor Nicolás</h1><div class="ln"></div><p class="r a" style="animation-delay:.2s">Software Engineer</p><ul class="tg a" style="animation-delay:.25s"><li>Event-driven architectures</li><li>Microservices</li><li>Scalable systems</li></ul></div>
<div class="so a" style="animation-delay:.3s"><span><img src="${icon("github-logo.png")}" alt="" width="50" height="50"></span><span><img src="${icon("linkedin-logo.png")}" alt="" width="50" height="50"></span></div></div>
<a class="bt a" style="animation-delay:.4s" href="#contact">Let's talk!</a></div></div>`;

const indexPath = path.join(build, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
if (html.includes("data-shell")) process.exit(0);
if (!html.includes('<div id="root"></div>')) throw new Error("#root not found in build/index.html");
html = html.replace("</head>", `${preload}</head>`).replace('<div id="root"></div>', `<div id="root" data-shell>${shell}</div>`);
fs.writeFileSync(indexPath, html);
console.log("inject-shell: preload hints and static hero added to build/index.html");
