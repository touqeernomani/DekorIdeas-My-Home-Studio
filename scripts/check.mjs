import fs from 'node:fs';
const html=fs.readFileSync('www/index.html','utf8');
for(const p of ['home','planner','moodboard','tools','guides','projects','pro']) if(!html.includes(`id="${p}"`)) throw new Error(`Missing page ${p}`);
for(const p of ['app.js','styles.css','manifest.webmanifest'])if(!fs.existsSync('www/'+p))throw new Error(`Missing ${p}`);
JSON.parse(fs.readFileSync('www/manifest.webmanifest','utf8'));
console.log('All 7 app sections and manifest present.');
