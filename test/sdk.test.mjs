import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { test, beforeEach, afterEach } from 'node:test'
import { runInNewContext } from 'node:vm'

const require = createRequire(import.meta.url)
const root = dirname(dirname(require.resolve('sentry-javascript')))
const { version } = JSON.parse(readFileSync(join(root, 'package.json')))
const dsn = 'https://key@logs.invalid/42'
const eventID = /^[0-9a-f]{12}4[0-9a-f]{3}[89ab][0-9a-f]{15}$/
const page = {
  crypto: globalThis.crypto,
  location: new URL('https://app.invalid/path?ticket=private#private'),
  document: { referrer: 'https://ref.invalid/secret?private=true' },
  navigator: { userAgent: 'test' }
}
const originalFetch = globalThis.fetch
globalThis.window = page
const sdk = await import('sentry-javascript')
let calls

function xhrStub(reply) {
  return class {
    open(method, url) { this.url = url }
    setRequestHeader() {}
    send(body) {
      calls.push({ url: this.url, body })
      const { status = 200, content = '{"id":"sent"}', timeout, interruption } = reply()
      if (interruption) {
        this.readyState = 2
        this.status = status
        this.onreadystatechange?.()
        this.readyState = 4
        this.status = 0
        this.onreadystatechange?.()
        queueMicrotask(() => this[interruption]())
        return
      }
      this.readyState = 4
      this.status = status
      this.response = content
      if (timeout) {
        if (this.timeout) queueMicrotask(() => this.ontimeout())
        return
      }
      queueMicrotask(() => this.onload())
    }
  }
}

beforeEach(() => {
  calls = []
  sdk.configureScope(scope => scope.clear())
  sdk.init({ dsn, envelope: true, enabled: true })
  globalThis.XMLHttpRequest = xhrStub(() => ({}))
  globalThis.fetch = () => { throw new Error('Unexpected fetch') }
})

afterEach(() => {
  delete page.fetch
  delete globalThis.XMLHttpRequest
  globalThis.fetch = originalFetch
})

function payload(envelope) {
  const lines = calls.at(-1).body.trim().split('\n')
  return JSON.parse(lines[envelope ? 2 : 0])
}

for (const envelope of [false, true]) {
  const endpoint = envelope ? 'envelope' : 'store'

  test(endpoint + ' isolates account changes and logout', async () => {
    sdk.init({ dsn, envelope })
    sdk.configureScope(scope => {
      scope.setUser({ id: 'A', email: 'a@example.invalid' })
      scope.addBreadcrumb({ message: 'A action' })
      scope.setExtra('session', 'A')
      scope.setTag('owner', 'A')
      scope.setUser({ id: 'B' })
    })
    await sdk.captureMessage('new account')
    assert.deepEqual(payload(envelope).user, { id: 'B', ip_address: '{{auto}}' })
    assert.deepEqual(payload(envelope).breadcrumbs, [])
    assert.deepEqual(payload(envelope).tags, {})
    assert.deepEqual(payload(envelope).extra, {})
    sdk.configureScope(scope => scope.setUser(null))
    await sdk.captureMessage('logout')
    assert.deepEqual(payload(envelope).user, { ip_address: '{{auto}}' })
  })

  test(endpoint + ' isolates a one-off user override without mutating scope', async () => {
    sdk.init({ dsn, envelope })
    sdk.configureScope(scope => scope.setUser({ id: 1, email: 'first@example.invalid' }))
    await sdk.captureMessage('one-off', { user: { id: 2 } })
    assert.deepEqual(payload(envelope).user, { id: 2, ip_address: '{{auto}}' })
    await sdk.captureMessage('scoped')
    assert.equal(payload(envelope).user.email, 'first@example.invalid')
  })

  test(endpoint + ' merges partial updates only for the same stable ID', async () => {
    sdk.init({ dsn, envelope })
    for (const id of ['A', 0]) {
      sdk.configureScope(scope => {
        scope.setUser({ id, email: 'first@example.invalid' })
        scope.setTag('owner', 'first')
        scope.setUser({ id, username: 'scoped' })
      })
      await sdk.captureMessage('once', { user: { id, username: 'temporary' } })
      assert.equal(payload(envelope).user.email, 'first@example.invalid')
      assert.equal(payload(envelope).user.username, 'temporary')
      assert.equal(payload(envelope).tags.owner, 'first')
      await sdk.captureMessage('later')
      assert.equal(payload(envelope).user.username, 'scoped')
      assert.equal(payload(envelope).user.email, 'first@example.invalid')
    }
  })

  for (const once of [true, false]) {
    test(endpoint + ' isolates unstable IDs for ' + (once ? 'single events' : 'setUser'), async () => {
      sdk.init({ dsn, envelope })
      for (const id of ['', '   ', undefined, Infinity]) {
        sdk.configureScope(scope => {
          scope.setUser({ id, email: 'a@example.invalid' })
          scope.setTag('owner', 'A')
          scope.setExtra('order', 'A')
          scope.addBreadcrumb({ message: 'A' })
        })
        const user = { id, username: 'B' }
        if (!once) sdk.configureScope(scope => scope.setUser(user))
        await sdk.captureMessage('B', once ? { user } : {})
        const event = payload(envelope)
        assert.equal(event.user.email, undefined)
        assert.deepEqual(event.tags, {})
        assert.deepEqual(event.extra, {})
        assert.deepEqual(event.breadcrumbs, [])
      }
    })
  }

  test(endpoint + ' sends only the page origin and path by default', async () => {
    sdk.init({ dsn, envelope })
    await sdk.captureMessage('first')
    assert.deepEqual(payload(envelope).request, { method: 'GET', url: 'https://app.invalid/path' })
    await sdk.captureMessage('second', { request: { url: 'https://example.invalid/override' } })
    assert.equal(payload(envelope).request.url, 'https://example.invalid/override')
  })

  test(endpoint + ' preserves the port and deployment prefix, reports current version', async () => {
    sdk.init({ dsn: 'https://key:secret@logs.invalid:9000/proxy/team/42/', envelope })
    await sdk.captureMessage('test')
    const url = new URL(calls[0].url)
    assert.equal(url.origin, 'https://logs.invalid:9000')
    assert.equal(url.pathname, '/proxy/team/api/42/' + endpoint + '/')
    assert.equal(url.searchParams.get('sentry_key'), 'key')
    assert.ok(!url.href.includes('secret'))
    assert.equal(JSON.parse(calls[0].body.split('\n')[0]).sdk.version, version)
  })
}

test('invalid reinitialization cannot send to the previous DSN', async () => {
  for (const invalid of ['invalid', 'https://logs.invalid/42', 'https://key@logs.invalid/', 'ftp://key@logs.invalid/42']) {
    sdk.init({ dsn: invalid })
    assert.equal((await sdk.captureMessage('test')).code, 400)
  }
  assert.equal(calls.length, 0)
})

test('restoring a valid DSN discards scope created while configuration was invalid', async () => {
  sdk.init({ dsn: '' })
  sdk.configureScope(scope => {
    scope.setUser({ id: 'A' })
    scope.addBreadcrumb({ message: 'A' })
    scope.setExtra('private', 'A')
    scope.setTag('owner', 'A')
  })
  sdk.init({ dsn: 'https://key@logs.invalid/43' })
  await sdk.captureMessage('after')
  const event = payload(true)
  assert.deepEqual(event.user, { ip_address: '{{auto}}' })
  assert.deepEqual(event.tags, {})
  assert.deepEqual(event.extra, {})
  assert.deepEqual(event.breadcrumbs, [])
})

test('same DSN retains project settings but a different DSN starts with project defaults', async () => {
  sdk.init({ dsn, release: 'a@1.0.0', environment: 'staging', envelope: false })
  sdk.init({ dsn })
  await sdk.captureMessage('A')
  assert.equal(payload(false).environment, 'staging')
  assert.equal(payload(false).release, 'a@1.0.0')
  sdk.init({ dsn: 'https://key@logs.invalid/43' })
  await sdk.captureMessage('B')
  assert.equal(new URL(calls[1].url).pathname, '/api/43/envelope/')
  assert.equal(payload(true).environment, 'production')
  assert.equal(payload(true).release, '')
})

test('changing projects never re-enables disabled uploads implicitly', async () => {
  sdk.init({ dsn, enabled: false })
  sdk.init({ dsn: 'https://key@logs.invalid/43' })
  assert.equal((await sdk.captureMessage('disabled')).code, 10001)
  assert.equal(calls.length, 0)
})

test('keeps the newest 100 breadcrumbs and supports manual clearing', async () => {
  sdk.configureScope(scope => {
    for (let i = 0; i < 103; i++) scope.addBreadcrumb({ message: String(i) })
  })
  await sdk.captureMessage('test')
  const records = payload(true).breadcrumbs
  assert.equal(records.length, 100)
  assert.equal(records[0].message, '3')
  assert.equal(records.at(-1).message, '102')
  sdk.configureScope(scope => scope.clearBreadcrumbs())
  await sdk.captureMessage('test')
  assert.deepEqual(payload(true).breadcrumbs, [])
})

for (const format of ['ESM', 'CommonJS', 'IIFE']) {
  test(format + ' loads, captures a message and an exception', async () => {
    const browser = { window: page, URL, Blob, XMLHttpRequest, setTimeout, clearTimeout }
    if (format === 'IIFE') runInNewContext(readFileSync(join(root, 'dist/index.js'), 'utf8'), browser)
    const api = format === 'ESM' ? sdk : format === 'IIFE' ? browser.Sentry : require('sentry-javascript')
    api.init({ dsn })
    assert.equal((await api.captureMessage('ok')).data.id, 'sent')
    const error = format === 'IIFE' ? runInNewContext('new Error("demo")', browser) : new Error('demo')
    assert.equal((await api.captureException(error)).code, 0)
    assert.equal(payload(true).exception.values[0].value, 'demo')
    assert.equal(JSON.parse(calls[0].body.split('\n')[0]).sdk.version, version)
  })
}

function transport(mode, reply) {
  if (mode === 'XHR') {
    globalThis.XMLHttpRequest = xhrStub(reply)
    return
  }
  delete globalThis.XMLHttpRequest
  page.fetch = globalThis.fetch = async (url, { body, signal }) => {
    calls.push({ url, body, signal })
    const { status = 200, content = '{"id":"sent"}', timeout } = reply()
    if (timeout) return new Promise(() => {})
    return new Response(content, { status })
  }
}

for (const mode of ['XHR', 'fetch']) {
  for (const status of [400, 413, 429]) {
    test(mode + ' does not retry HTTP ' + status, async () => {
      transport(mode, () => ({ status }))
      const result = await sdk.captureMessage('test')
      assert.equal(result.code, status)
      assert.equal(calls.length, 1)
    })
  }

  for (const content of ['', '<html>error</html>']) {
    test(mode + ' settles on ' + (content ? 'malformed' : 'empty') + ' response without duplicate upload', async () => {
      transport(mode, () => ({ content }))
      const result = await sdk.captureMessage('test')
      assert.equal(result.code, 500)
      assert.match(result.message, /response/i)
      assert.equal(calls.length, 1)
    })
  }

  for (const final of [200, 503, 429]) {
    test(mode + ' retries once after 503 and preserves final status ' + final, async t => {
      t.mock.timers.enable({ apis: ['setTimeout'] })
      transport(mode, () => ({ status: calls.length === 1 ? 503 : final }))
      const pending = sdk.captureMessage('test')
      await new Promise(resolve => setImmediate(resolve))
      t.mock.timers.tick(1000)
      const result = await pending
      assert.equal(result.code, final === 200 ? 0 : final)
      assert.equal(calls.length, 2)
      assert.match(JSON.parse(calls[0].body.split('\n')[0]).event_id, eventID)
      assert.equal(calls[1].body, calls[0].body)
    })
  }

  const disabled = { dsn, enabled: false }
  const invalid = { dsn: 'invalid' }
  const otherProject = { dsn: 'https://key@logs.invalid/43' }
  for (const [change, updates] of [
    ['disabling uploads', [disabled]],
    ['an invalid DSN', [invalid]],
    ['switching projects', [otherProject]],
    ['disabling and re-enabling uploads', [disabled, { dsn, enabled: true }]],
    ['restoring an invalidated DSN', [invalid, { dsn }]],
    ['switching projects and back', [otherProject, { dsn }]]
  ]) {
    test(mode + ' skips a pending retry after ' + change, async t => {
      t.mock.timers.enable({ apis: ['setTimeout'] })
      transport(mode, () => ({ status: calls.length === 1 ? 503 : 200 }))
      const pending = sdk.captureMessage('old event')
      await new Promise(resolve => setImmediate(resolve))
      for (const options of updates) sdk.init(options)
      t.mock.timers.tick(1000)
      const result = await pending
      assert.equal(calls.length, 1)
      assert.deepEqual(result, { code: 503, data: null, message: 'HTTP 503' })
    })
  }

  test(mode + ' preserves a pending retry on the same enabled DSN', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    transport(mode, () => ({ status: calls.length === 1 ? 503 : 200 }))
    const event_id = '0123456789ab4def8123456789abcdef'
    const pending = sdk.captureMessage('retry', { event_id })
    await new Promise(resolve => setImmediate(resolve))
    sdk.init({ dsn, enabled: true })
    t.mock.timers.tick(1000)
    assert.equal((await pending).code, 0)
    assert.equal(calls.length, 2)
    assert.equal(calls[1].url, calls[0].url)
    assert.equal(calls[1].body, calls[0].body)
    assert.equal(JSON.parse(calls[1].body.split('\n')[0]).event_id, event_id)
  })

  test(mode + ' accepts an in-flight success after disabling uploads', async () => {
    transport(mode, () => ({}))
    const pending = sdk.captureMessage('already sent')
    sdk.init(disabled)
    assert.equal((await pending).data.id, 'sent')
    assert.equal(calls.length, 1)
  })

  test(mode + ' times out stalled requests and terminates retries', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    transport(mode, () => ({ timeout: true }))
    const pending = sdk.captureMessage('test')
    for (const delay of [10000, 1000, 10000]) {
      await new Promise(resolve => setImmediate(resolve))
      t.mock.timers.tick(delay)
    }
    const result = await pending
    assert.equal(result.code, 500)
    assert.match(result.message, /timed out/i)
    assert.equal(calls.length, 2)
    if (mode === 'fetch') assert.ok(calls.every(c => c.signal.aborted))
  })
}

test('encodes DSN keys once, including reserved query characters', async () => {
  for (const [source, expected] of [['a+b&c', 'a+b&c'], ['a%2Bb%26c', 'a+b&c']]) {
    sdk.init({ dsn: 'https://' + source + '@logs.invalid/42' })
    await sdk.captureMessage('key')
    const url = new URL(calls.at(-1).url)
    assert.equal(url.searchParams.get('sentry_key'), expected)
    assert.equal(url.searchParams.size, 3)
  }
})

test('exception frames exclude page query strings and fragments', async () => {
  const error = new Error('test')
  error.stack = 'Error: test\n    at foo (https://app.invalid/view.js?ticket=private#private:12:34)'
  await sdk.captureException(error)
  const frame = payload(true).exception.values[0].stacktrace.frames[0]
  assert.equal(frame.filename, 'https://app.invalid/view.js')
  assert.equal(frame.abs_path, frame.filename)
})

test('one-shot extra data does not modify nested scope data', async () => {
  sdk.configureScope(scope => scope.setExtra('cart', { color: 'blue', count: 1 }))
  await sdk.captureMessage('override', { extra: { cart: { count: 3 } } })
  assert.deepEqual(payload(true).extra.cart, { color: 'blue', count: 3 })
  await sdk.captureMessage('scoped')
  assert.deepEqual(payload(true).extra.cart, { color: 'blue', count: 1 })
})

test('fetch deadline includes response body reads', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  page.fetch = async (url, { signal }) => {
    calls.push({ url, signal })
    return { status: 200, ok: true, text: () => new Promise(() => {}) }
  }
  const pending = sdk.captureMessage('test')
  for (const delay of [10000, 1000, 10000]) {
    await new Promise(resolve => setImmediate(resolve))
    t.mock.timers.tick(delay)
  }
  assert.match((await pending).message, /timed out/i)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].signal.aborted, true)
})

for (const envelope of [false, true]) {
  const endpoint = envelope ? 'envelope' : 'store'

  test(endpoint + ' never repeats a POST after a 200 with a broken response stream', async () => {
    sdk.init({ dsn, envelope })
    page.fetch = async (url, { body }) => {
      calls.push({ url, body })
      const stream = new ReadableStream({
        start(controller) { controller.error(new Error('private details')) }
      })
      return new Response(stream, { status: 200 })
    }
    const result = await sdk.captureMessage('once')
    assert.equal(calls.length, 1)
    assert.equal(result.code, 500)
    assert.doesNotMatch(result.message, /private/)
  })

  test(endpoint + ' generates a fresh event ID per capture without changing the caller options', async () => {
    sdk.init({ dsn, envelope })
    const options = Object.freeze({ event_id: undefined })
    await sdk.captureMessage('same', options)
    await sdk.captureMessage('same', options)
    await sdk.captureException(new Error('same'))
    const ids = calls.map(({ body }) => {
      const lines = body.split('\n')
      if (envelope) assert.equal('event_id' in JSON.parse(lines[2]), false)
      return JSON.parse(lines[0]).event_id
    })
    assert.equal(ids.length, 3)
    for (const id of ids) assert.match(id, eventID)
    assert.equal(new Set(ids).size, 3)
    assert.equal(options.event_id, undefined)
  })

  for (const mode of ['XHR', 'fetch']) {
    test(endpoint + ' ' + mode + ' reuses the generated event ID after a lost acknowledgement', async t => {
      t.mock.timers.enable({ apis: ['setTimeout'] })
      sdk.init({ dsn, envelope })
      transport(mode, () => {
        if (calls.length === 1) {
          if (mode === 'XHR') return { status: 0, interruption: 'onerror' }
          throw new TypeError('Failed to fetch')
        }
        return { content: '{}' }
      })
      const pending = sdk.captureMessage('retry')
      await new Promise(resolve => setImmediate(resolve))
      t.mock.timers.tick(1000)
      const result = await pending
      assert.equal(result.code, 0)
      assert.equal(result.data, null)
      assert.equal(calls.length, 2)
      assert.match(JSON.parse(calls[0].body.split('\n')[0]).event_id, eventID)
      assert.equal(calls[1].body, calls[0].body)
    })
  }

  test(endpoint + ' preserves the event ID and body when retrying a network failure', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    sdk.init({ dsn, envelope })
    page.fetch = async (url, { body }) => {
      calls.push({ url, body })
      if (calls.length === 1) throw new Error('offline')
      return new Response('{"id":"ok"}')
    }
    const event_id = '0123456789ab4def8123456789abcdef'
    const pending = sdk.captureMessage('retry', { event_id })
    await new Promise(resolve => setImmediate(resolve))
    t.mock.timers.tick(1000)
    assert.equal((await pending).code, 0)
    assert.equal(calls.length, 2)
    assert.deepEqual(calls[1], calls[0])
    assert.equal(JSON.parse(calls[0].body.split('\n')[0]).event_id, event_id)
  })
}

test('event IDs remain available when Web Crypto is missing or blocked', async () => {
  const original = page.crypto
  try {
    for (const crypto of [undefined, { getRandomValues() { throw new Error('blocked') } }]) {
      page.crypto = crypto
      assert.equal((await sdk.captureMessage('legacy')).code, 0)
      assert.match(JSON.parse(calls.at(-1).body.split('\n')[0]).event_id, eventID)
    }
  } finally {
    page.crypto = original
  }
})

for (const [status, interruption] of [[200, 'ontimeout'], [201, 'onerror'], [413, 'onerror'], [429, 'ontimeout'], [503, 'ontimeout']]) {
  test('XHR retains HTTP ' + status + ' retry policy on ' + interruption, async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    globalThis.XMLHttpRequest = xhrStub(() => ({ status, interruption }))
    const pending = sdk.captureMessage('interrupted')
    await new Promise(resolve => setImmediate(resolve))
    t.mock.timers.tick(1000)
    const result = await pending
    assert.equal(calls.length, status === 503 ? 2 : 1)
    assert.equal(result.code, status < 300 ? 500 : status)
  })
}

for (const mode of ['XHR', 'fetch']) {
  test(mode + ' rejects malformed acknowledgement shapes without resending', async () => {
    for (const content of ['true', '[]', 'null', '{"detail":"private"}', '{"id":42}', '{"id":" "}']) {
      calls = []
      transport(mode, () => ({ content }))
      const response = await sdk.captureMessage('ack')
      assert.equal(calls.length, 1)
      assert.equal(response.code, 500)
      assert.equal(response.data, null)
      assert.doesNotMatch(response.message, /private/)
    }
  })

  test(mode + ' accepts an empty JSON object when the response omits the event ID', async () => {
    transport(mode, () => ({ content: '{}' }))
    assert.deepEqual(await sdk.captureMessage('no ID'), { code: 0, data: null, message: '' })
    assert.equal(calls.length, 1)
  })

  test(mode + ' treats 204 as success without an event ID', async () => {
    transport(mode, () => ({ status: 204, content: null }))
    assert.deepEqual(await sdk.captureMessage('empty'), { code: 0, data: null, message: '' })
    assert.equal(calls.length, 1)
  })
}

test('an Error without a parseable stack still reports its name and message', async () => {
  const error = new Error('lost stack')
  delete error.stack
  const pending = sdk.captureException(error)
  assert.equal(typeof pending.then, 'function')
  assert.equal((await pending).code, 0)
  assert.deepEqual(payload(true).exception.values[0], { type: 'Error', value: 'lost stack' })
})

for (const envelope of [true, false]) {
  const endpoint = envelope ? 'envelope' : 'store'
  test(endpoint + ' serializes scoped BigInts without losing precision or poisoning future captures', async () => {
    sdk.init({ dsn, envelope })
    const count = 9007199254740993n
    sdk.configureScope(scope => scope.setExtra('metrics', { count }))
    for (const message of ['first', 'later']) {
      const response = await sdk.captureMessage(message)
      assert.equal(response.code, 0)
      assert.equal(payload(envelope).extra.metrics.count, count.toString())
    }
  })
}

test('an unserializable event returns a local, sanitized error without issuing a POST', async () => {
  const loop = {}
  loop.self = loop
  const response = await sdk.captureMessage('first', { extra: { loop } })
  assert.equal(response.code, 400)
  assert.equal(calls.length, 0)
  assert.equal((await sdk.captureMessage('next')).code, 0)
})
