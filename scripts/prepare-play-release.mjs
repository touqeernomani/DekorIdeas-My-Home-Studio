
import fs from 'node:fs';

const vars = 'android/variables.gradle';

if (!fs.existsSync(vars)) {
  throw new Error('Android project missing. Run npx cap add android first.');
}

let gradle = fs.readFileSync(vars, 'utf8');

for (const [key, value] of [
  ['compileSdkVersion', '36'],
  ['targetSdkVersion', '36']
]) {
  const re = new RegExp(`(\\b${key}\\s*=\\s*)\\d+`);

  if (!re.test(gradle)) {
    throw new Error(`Could not find ${key} in ${vars}. Inspect generated Gradle file before publishing.`);
  }

  gradle = gradle.replace(re, (_, prefix) => `${prefix}${value}`);
}

fs.writeFileSync(vars, gradle);

const app = 'android/app/build.gradle';

if (!fs.existsSync(app)) {
  throw new Error('Missing Android app Gradle file.');
}

let content = fs.readFileSync(app, 'utf8');

content = content.replace(/\bversionCode\s+\d+/, 'versionCode 2');
content = content.replace(/\bversionName\s+"[^"]+"/, 'versionName "1.0.1"');

if (
  !/versionCode\s+2\b/.test(content) ||
  !/versionName\s+"1\.0\.1"/.test(content)
) {
  throw new Error('Could not set versionCode/versionName in Android build.gradle');
}

fs.writeFileSync(app, content);

console.log('Prepared Android API 36 target and v1.0.1 (code 2).');
