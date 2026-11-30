'use strict';
// V17.22.67 regression: compact quantity controls in both the in-page form and its modal.
// No third-party dependencies. Interactive CSS geometry is separately checked in Chromium.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const src = fs.readFileSync('app.js','utf8');
const css = fs.readFileSync('src/styles/weaning-v67.css','utf8');
const sw = fs.readFileSync('sw.js','utf8');
const index = fs.readFileSync('index.html','utf8');
assert.match(src, /class="feedTimerStart weanTimerStart" onclick="startWeaningTimer\(\)"/, 'weaning start button should use feed timer pill');
assert.match(src, /class="weanStepRow"/, 'quantity row should exist');
assert.match(src, /class="weanStepRow weanWasteRow"/, 'discarded quantity row should exist');
assert.match(src, /class="weanPresets"/, 'quick presets container should exist');
assert.match(src, /class="weanPresetUnit"/, 'preset must show g\/ml');
assert.match(src, /<details class="weanOptional"/, 'optional details remain collapsed');
assert.match(css, /#careFormCard \.weanStepRow/, 'styles must bind to moved card, not to original #careAdd parent');
assert.match(css, /grid-template-columns:48px minmax\(0,1fr\) 58px 52px!important/, 'four-column responsive layout required');
assert.match(css, /\.weanPresets>button/, 'quick presets buttons have bounded width');
assert.match(css, /overflow-x:auto!important/, 'presets scroll horizontally');
assert.match(css, /\.weanTimerStart\.feedTimerStart/, 'timer visually matches feed timer');
assert.match(index, /src\/styles\/weaning-v67\.css\?v=17\.22\.67/, 'versioned stylesheet must be linked');
assert.match(sw, /src\/styles\/weaning-v67\.css/, 'offline cache must include new stylesheet');
assert.match(fs.readFileSync('boot.js','utf8'), /17\.22\.67/, 'boot version must be current');
assert.match(fs.readFileSync('build.json','utf8'), /17\.22\.67/, 'build version must be current');
console.log('PASS V17.22.67: modal-safe four-track quantity controls, quick presets, timer parity and versioned offline cache');
