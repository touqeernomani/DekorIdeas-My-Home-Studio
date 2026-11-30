import fs from 'node:fs';
for (const f of ['www/index.html','www/app.js','www/styles.css','www/assets/logo.png']) {if(!fs.existsSync(f))throw new Error('Missing '+f)}
console.log('Static app ready in www/');
