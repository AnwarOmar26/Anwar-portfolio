import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const forbidden = /illegitimate|royal lineage|betray(?:al|ed)|time.manipulation|earlier (?:age|timeline|era)|father[’']s|powers (?:are|were) gone|lost (?:his )?powers|rise[s]? to (?:a )?throne|fractures time|fractured.time|fallen.heir|\bprince\b|time and consequences/ig;
let checked=0;
function visit(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())visit(file);else if(/\.(?:html|js|json|txt|xml)$/.test(file)){const text=fs.readFileSync(file,"utf8");forbidden.lastIndex=0;const matches=text.match(forbidden);assert(!matches,`${file}: forbidden story text: ${[...new Set(matches||[])].join(", ")}`);checked++;}}}
visit("out");
const hash = file => createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const expected="6546d22d228c7dd8528415ad09a47c701ae4fa779f3fdffd5b4071daf71a4e3d";
assert.equal(hash("public/game/heir-of-nothing/official-teaser.mp4"),expected,"Official video changed");
assert.equal(hash("out/game/heir-of-nothing/official-teaser.mp4"),expected,"Exported video changed");
assert(!fs.existsSync("out/game/heir-of-nothing/fractured-time-1600.webp"),"Retired concept was republished");
console.log(`PASS: ${checked} exported text/JS/metadata assets checked for forbidden story details; official teaser SHA-256 unchanged.`);