import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'

const source = readFileSync(new URL('../src/interactions/channel.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
})
const origin = 'https://www.tono-operation.com'
const storage = new Map()
function visit(referrer, search = '', preview = false) {
  const context = {
    exports: {}, URL, URLSearchParams, location: { origin, search },
    document: { referrer, body: { dataset: { preview: String(preview) } } },
    performance: { getEntriesByType: () => [{ type: 'navigate' }] },
    sessionStorage: {
      getItem: (key) => storage.get(key),
      setItem: (key, value) => storage.set(key, value),
    },
  }
  runInNewContext(outputText, context)
  return context.exports.contactChannel
}

for (const [referrer, expected] of [
  ['m.blog.naver.com', 'naver_blog'], ['blog.naver.com', 'naver_blog'],
  ['m.place.naver.com', 'naver_place'], ['map.naver.com', 'naver_place'],
  ['search.naver.com', 'naver'], ['naver.me', 'naver'], ['pf.kakao.com', 'kakao'],
  ['www.bing.com', 'bing'], ['www.google.co.kr', 'google'], ['chatgpt.com', 'chatgpt'],
  ['www.daangn.com', 'daangn'], ['blog.naver.com.example.org', 'other'],
]) {
  assert.equal(visit('https://' + referrer + '/path'), expected)
  assert.equal(visit(origin + '/service/management'), expected)
}
assert.equal(visit('', '?utm_source=naver_blog'), 'naver_blog')
assert.equal(visit('', '?utm_source=naver_place', true), 'unknown')
assert.deepEqual([...storage], [['tono:channel', 'naver_blog']])
assert.equal(visit('', '?utm_source=anything'), 'unknown')
assert.equal(visit(''), 'unknown')
