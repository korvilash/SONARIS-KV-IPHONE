const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file.split('?')[0]));
const html = read('index.html');

function worker() {
  const listeners = {};
  const context = {
    URL, Request, Response, Promise,
    caches: { open: () => Promise.resolve({}), keys: () => Promise.resolve([]), match: () => Promise.resolve() },
    fetch: () => Promise.resolve({ ok: false }),
    self: {
      registration: { scope: 'https://music.example.test/app/' },
      addEventListener: (name, listener) => { listeners[name] = listener; }
    }
  };
  vm.runInNewContext(read('sw.js') + '\nglobalThis.shell = SHELL;', context);
  return {
    shell: context.shell,
    handles(url, headers, method) {
      let handled = false;
      listeners.fetch({
        request: { url, method: method || 'GET', mode: 'cors', headers: new Headers(headers) },
        respondWith: () => { handled = true; },
        waitUntil: () => {}
      });
      return handled;
    }
  };
}

test('the manifest installs a standalone app named Sonaris KV', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.name, 'Sonaris KV');
  assert.equal(manifest.display, 'standalone');
  manifest.icons.forEach((icon) => assert.ok(exists(icon.src), icon.src));
});

test('every file referenced by the page exists', () => {
  const references = Array.from(html.matchAll(/(?:src|href)="((?:js|css|icons|assets|manifest)[^"]*)"/g), (m) => m[1]);
  assert.ok(references.length > 30);
  references.forEach((file) => assert.ok(exists(file), file));
});

test('the offline shell lists exactly the scripts and styles the page loads', () => {
  const shell = Array.from(worker().shell);
  const loaded = Array.from(html.matchAll(/(?:src|href)="((?:js|css)\/[^"]*)"/g), (m) => m[1]);
  assert.deepEqual(shell.filter((url) => /^(js|css)\//.test(url)).sort(), loaded.sort());
  shell.filter((url) => url !== './').forEach((url) => assert.ok(exists(url), url));
});

test('the service worker never touches audio, APIs or other origins', () => {
  const { handles } = worker();
  const base = 'https://music.example.test/app/';
  assert.equal(handles(base + 'js/app.js?v=1'), true);
  assert.equal(handles(base + 'rest/stream.view?id=1'), false);
  assert.equal(handles(base + 'listen/api/v1/me'), false);
  assert.equal(handles('https://music.example.test/rest/stream.view?id=1'), false);
  assert.equal(handles('https://other.example.test/app/js/app.js'), false);
  assert.equal(handles(base + 'js/app.js', { range: 'bytes=0-1' }), false);
  assert.equal(handles(base + 'js/app.js', {}, 'POST'), false);
});

test('the client code carries no embedded credentials', () => {
  fs.readdirSync(path.join(root, 'js')).forEach((file) => {
    assert.doesNotMatch(read('js/' + file), /(password|token|secret|api[_-]?key)\s*[:=]\s*['"][A-Za-z0-9+/]{12,}['"]/i, file);
  });
});

test('updating the app only deletes its own old caches, not the iPad ones on the same domain', async () => {
  const listeners = {};
  const deleted = [];
  const names = ['sonaris-kv-shell-v1', 'sonaris-kv-ipad-shell-v19', 'otra-web'];
  vm.runInNewContext(read('sw.js'), {
    Promise,
    caches: { keys: () => Promise.resolve(names), delete: (key) => { deleted.push(key); return Promise.resolve(true); } },
    self: { clients: { claim: () => Promise.resolve() }, addEventListener: (name, listener) => { listeners[name] = listener; } }
  });
  let done;
  listeners.activate({ waitUntil: (promise) => { done = promise; } });
  await done;
  assert.deepEqual(deleted, ['sonaris-kv-shell-v1']);
});
