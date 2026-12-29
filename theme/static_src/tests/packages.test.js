// Checks that the npm packages behind the Tailwind build are installed and work.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const { devDependencies } = require('../package.json');

function run(command, args) {
  return execFileSync(command, args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });
}

// A scratch folder inside the project, so that packages still resolve from it.
function scratch(t) {
  const dir = fs.mkdtempSync(path.join(root, '.test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('every package in package.json is installed', () => {
  for (const name of Object.keys(devDependencies)) {
    const manifest = path.join(root, 'node_modules', name, 'package.json');
    assert.ok(fs.existsSync(manifest), `${name} is missing, run npm ci`);
  }
});

// Compiles a small stylesheet with the project's postcss.config.js.
function compile(t, mode) {
  const dir = scratch(t);
  const input = path.join(dir, 'in.css');
  const output = path.join(dir, 'out.css');
  fs.writeFileSync(path.join(dir, 'page.html'), '<p class="underline"></p>');
  fs.writeFileSync(input, [
    '@import "tailwindcss" source(none);',
    '@source "./page.html";',
    ':root { --brand: #123456; }',
    '.card { .title { color: var(--brand); } }',
  ].join('\n'));

  run('npx', ['cross-env', `NODE_ENV=${mode}`, 'postcss', input, '-o', output]);
  return fs.readFileSync(output, 'utf8');
}

for (const mode of ['development', 'production']) {
  test(`${mode} build runs Tailwind and keeps nested CSS`, (t) => {
    const css = compile(t, mode);

    assert.match(css, /\.underline/, 'tailwindcss did not generate the class');
    // postcss-nested or Tailwind flattens the nesting.
    assert.match(css, /\.card \.title/);
    assert.match(css, /var\(--brand\)/);
  });
}

test('rimraf removes a folder', (t) => {
  const dir = scratch(t);
  fs.writeFileSync(path.join(dir, 'file.txt'), 'x');
  run('npx', ['rimraf', dir]);
  assert.ok(!fs.existsSync(dir));
});

test('npm run build produces the project stylesheet', () => {
  run('npm', ['run', 'build']);
  const css = fs.readFileSync(path.join(root, '..', 'static', 'css', 'dist', 'styles.css'), 'utf8');
  assert.match(css, /\.bg-page/, 'the theme colors are missing from the build');
});
