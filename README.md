# sentry-javascript

A browser SDK for sending messages and exceptions to [self-hosted Sentry](https://develop.sentry.dev/self-hosted/).
The application decides what to capture. The SDK uses
[Envelope](https://develop.sentry.dev/sdk/foundations/envelopes/) by default.
Use the [deprecated Store endpoint](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/)
only when required by an older deployment.

## Install

Choose one build. Use the package root in a browser bundle, or load the
classic script before your application code. Each build keeps a separate
scope, so initialize and capture through the same instance.

### Using npm

```sh
npm install --save-exact sentry-javascript@2.0.0
```

### Using yarn

```sh
yarn add --exact sentry-javascript@2.0.0
```

### Using unpkg CDN

```html
<script src="https://unpkg.com/sentry-javascript@2.0.0/dist/index.js"></script>
```

The script exposes `window.Sentry`. Pin the version to avoid picking up
unexpected major upgrades. For local testing, serve `dist/index.js` from
the installed package.

## Upgrading from 1.0.3

The four public functions keep their signatures. Version 2 changes which
context an event inherits and what counts as an acknowledged upload.

- **User updates.** Include the same stable `id` on each partial update.
  A replacement profile with a different or missing ID drops the previous
  user's fields, tags, extras and breadcrumbs. Set the user first, then add
  account-specific context. Reapply shared tags after switching accounts or
  signing out. A per-event `user` override applies the same isolation to that
  event only.
- **Project changes.** When changing the DSN, pass the new project's settings
  again and rebuild its scope. An invalid DSN stops uploads. If you explicitly
  disabled uploads, set `enabled: true` to resume them.
- **Event data.** Check dashboards that depend on query strings, fragments,
  referrers or user agents. These are omitted from the default page metadata.
  Scope history keeps the newest 100 breadcrumbs.
- **Responses.** Check `result.code` before reading `result.data?.id`. HTTP 204
  and a JSON object with no fields are successful acknowledgements without an ID.
  A proxy returning an unsupported response shape can produce code `500`.
  See [capture results](#capture-results) before adding any application retries.
- **Imports.** Import the package root or use the browser script above. The
  package no longer ships TypeScript sources, Git hooks or build configuration.

See the [changelog](./CHANGELOG.md) for the full list of changes.

## Usage

### Initialization

Choose the import that matches your bundler. Skip this step for the classic script.

#### ESM

```js
import * as Sentry from 'sentry-javascript'
```

#### CommonJS

```js
const Sentry = require('sentry-javascript')
```

Replace the example DSN with the public DSN from your project. Never put
an account token or a server secret in the browser.

```js
Sentry.init({
  dsn: 'https://publicKey@logs.example.org:9000/team/42',
  environment: 'production',
  release: 'checkout@3.2.0'
})
```

If your application wraps Fetch or XMLHttpRequest to log requests, exclude
both collector URLs before capturing errors. Reporting the SDK's own requests
can cause recursive uploads. For the DSN above, match the collector origin
`https://logs.example.org:9000` and either path below, ignoring the query string.

- `/team/api/42/envelope/`
- `/team/api/42/store/`

### Configure scope

```js
Sentry.configureScope(scope => {
  scope.setUser({ id: 'user-42', username: 'Ada' })
  scope.setTag('area', 'checkout')
  scope.setExtra('cartSize', 3)
  scope.addBreadcrumb({ category: 'cart', message: 'Payment started' })
})

Sentry.configureScope(scope => {
  // Keep the same ID when changing only one field.
  scope.setUser({ id: 'user-42', username: 'Ada W.' })
})
```

### Capture message

```js
Sentry.captureMessage('Checkout delayed', 'warning').then(result => {
  if (result.code !== 0) {
    // Handle the failure locally without reporting it through this SDK.
    return
  }
  if (result.data) {
    console.log('Event ID', result.data.id)
  }
})
```

### Capture exception

```js
window.addEventListener('error', event => {
  if (event.error instanceof Error) {
    Sentry.captureException(event.error, { tags: { source: 'window' } })
  }
})
```

### Sign out

```js
Sentry.configureScope(scope => scope.setUser(null))
```

Signing out clears the saved user, tags, extras and breadcrumbs. Use
`scope.clear()` to reset the log level as well.

## API reference

### Sentry.init(options)

Call `init` before capturing events. It returns `void`.

| Option | Default | Behavior |
| --- | --- | --- |
| `dsn` | Required | HTTP(S) DSN containing the public key and a project ID. Ports and deployment prefixes are supported. Omit the query and fragment. |
| `enabled` | `true` | Set to `false` to stop uploads. |
| `envelope` | `true` | Use Envelope by default. Set to `false` for Store. |
| `debug` | `false` | Print local diagnostics. Keep this off in production. |
| `environment` | `'production'` | Environment name for this project. |
| `release` | Empty string | Application release in the form `name@1.2.3`. This is independent of the SDK version. |

Reusing the same valid DSN string preserves omitted settings. Changing it
clears the scope and restores the default environment, release, debug and
protocol unless you supply them again. The enabled flag persists across
project changes. Initializing with a valid DSN after an invalid one also
discards scope accumulated during the invalid configuration.

### Sentry.configureScope(callback)

The callback receives the current SDK instance's shared scope. The method
returns `void`. Changes apply to subsequent captures.

| Method | Effect |
| --- | --- |
| `setUser(user)` | Set a [user](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/user/) with optional `id`, `username`, `email` and `ip_address` fields. Pass `null` to sign out. |
| `setTag(key, value)` and `removeTag(key)` | Set or remove a string tag. Both key and value must be strings. |
| `setExtra(key, value)` and `removeExtra(key)` | Set or remove extra context by string key. Use serializable values. |
| `setLevel(level)` | Set the default level for future events. |
| `addBreadcrumb(record)` | Add a [breadcrumb](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/breadcrumbs/) with optional `type`, `category`, `message`, `data`, `level` and `timestamp`. |
| `clearBreadcrumbs()` | Remove the saved breadcrumbs. |
| `clear()` | Clear the user, tags, extras, breadcrumbs and scope level. Keep the project settings. |

A stable user ID is a nonblank string or a finite number, including zero.
The number `0` and the string `'0'` identify different users. When replacing
an existing profile, only a matching stable ID permits a partial update.
An ID is optional for a standalone profile.

### Sentry.captureMessage(message, options)

Pass a nonempty string. The second argument can be a log level or an
[options object](#capture-options). The default level is
`info` unless the scope specifies another level.

### Sentry.captureException(error, options)

Pass an `Error` and an optional [options object](#capture-options).
The default level is `error` unless the scope specifies another level. If the
stack cannot be parsed, the event still contains the error name and message.

### Capture options

Both capture methods return a `Promise<SentrySDKResponse>`. Event options
apply to one capture and leave the saved scope unchanged.

| Option | Meaning |
| --- | --- |
| `event_id` | Optional lowercase UUIDv4 as 32 hexadecimal characters without dashes. If omitted, the SDK generates a fresh ID per capture. It places the ID in the Envelope header or the Store payload. |
| `level` | `fatal`, `error`, `warning`, `info` or `debug`. Overrides the scope level. |
| `message` | A string or a [message object](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/message/). Overrides the first argument of `captureMessage`. |
| `type` | Envelope item type. Defaults to `event`. |
| `exception` | [Exception data](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/) for this event. |
| `request` | [Request data](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/request/) merged with the default page metadata. |
| `user` | Omit to use the saved profile. When a profile is saved, a different or missing ID excludes that account’s context for this event. |
| `tags` and `extra` | String tags and additional context for this event. |
| `breadcrumbs` | A nonempty array replaces the saved history for this event. |

By default the request contains `GET` and the page origin and path. The SDK
omits query strings and fragments from stack frame filenames. It requests
automatic IP detection with `ip_address: '{{auto}}'` by default. Review path
segments, error messages and all explicitly supplied values for sensitive
data. BigInts are encoded as decimal strings. Remove cyclic data from the
scope if serialization fails.

## Capture results

Both protocols return the same result format. An acknowledgement confirms
the HTTP response. It does not guarantee that the event was indexed.

| Field | Type | Meaning |
| --- | --- | --- |
| `code` | `number` | Zero for an acknowledgement, otherwise a local error code or HTTP status. |
| `data` | `{ id: string } \| null` | An event ID when the collector returns one, otherwise `null`. |
| `message` | `string` | An empty string on success or a diagnostic message on failure. |

### Result codes

| Code | Meaning |
| --- | --- |
| `0` | HTTP 204, or another 2xx response with `{}` or a JSON object containing a nonblank string `id`. |
| `400` | Missing or invalid configuration, invalid capture arguments, a serialization error or HTTP 400. |
| `413` | The serialized request exceeds the SDK's 20 MiB limit or the server returned HTTP 413. |
| `429` | The server rate-limited the request. |
| `500` | Network error, timeout, unreadable or invalid acknowledgement, or HTTP 500. Inspect `message` for details. |
| Other HTTP errors | The response status, for example `403` or `503`. |
| `10001` | Uploads are explicitly disabled with a valid DSN. |

### Retries and acknowledgements

Each attempt has a 10-second deadline including the response body. A network
failure or timeout before receiving an HTTP status, or a 5xx response, allows
one retry after one second. The retry reuses the same body and the same
`event_id`, whether generated or supplied. Disabling uploads, invalidating
the DSN or changing it cancels pending retries, even if the original
configuration is restored. In-flight requests can still complete.

The SDK never retries a 4xx or a 2xx response. A 2xx response with an
unreadable body or an unsupported acknowledgement can return code `500`
even if the event was stored. An empty HTTP 200 body returns `500`, while `{}` succeeds.
If the collector stored an event but the HTTP status never arrived, a retry
can still reach it twice. A stable ID helps the collector deduplicate events.
Check the collector before resending. A separate capture generates a new ID
unless you supply one.

## TypeScript Support

The package includes declarations for ESM and CommonJS. After initialization,
use the result code to check success, including responses without an ID.

```ts
import * as Sentry from 'sentry-javascript'
import type { SentrySDKResponse } from 'sentry-javascript'

export async function reportStatus(): Promise<boolean> {
  const result: SentrySDKResponse = await Sentry.captureMessage('Checkout ready')
  return result.code === 0
}
```

## Development

Use Node.js 24. The registry override downloads the versions pinned in the
lockfile. Disabling installation scripts avoids changing local Git hooks.

```sh
npm ci --ignore-scripts --no-audit --registry=https://registry.npmjs.org --replace-registry-host=always
npm run typecheck
npm run build
npm test
npm pack --dry-run --ignore-scripts
```

Tests use simulated browser APIs and send no live events. CI also installs
the tarball in an empty project, runs the tests there and checks TypeScript
consumers in both module formats. Rebuild after changing the package version
so that all three distributions report the same SDK version.

## License

[MIT](./LICENSE)
