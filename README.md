# sentry-javascript
A generic Javascript SDK based on [Self-Hosted Sentry](https://develop.sentry.dev/self-hosted/).

## Local build and compatibility

These notes describe the source checkout. Published 1.0.3 builds predate the fixes below.
The SDK targets browsers. Use the package root for ESM and CommonJS, or load
`dist/index.js` as a browser script. Each distribution has its own module scope.
Initialize and capture through the same instance.

- Provide an HTTP(S) DSN with a public key and project ID. A reverse proxy prefix
  and explicit port are supported, e.g. `https://key@logs.example.org:9000/team/42`.
  Reusing the same DSN preserves omitted settings. Changing the DSN clears
  the scope and resets the environment, release, debug and envelope settings
  to their defaults unless supplied again. An invalid DSN stops uploads.
  The next valid initialization discards scope added while the DSN was invalid.
  If uploads were explicitly disabled, use `enabled: true` to resume them.
  Disabling uploads or changing the DSN cancels pending retries, even if you
  restore the previous settings. Requests already sent can still complete.
- To update part of a profile, include the same stable ID in every call to
  `setUser`. A stable ID is a nonblank string or a finite number, including 0.
  The numeric ID `0` and the string ID `"0"` are distinct. A different or
  missing stable ID replaces the previous profile and clears breadcrumbs,
  extras and tags. Set the user before adding account-specific context.
  Call `setUser(null)` to sign out. A per-event user follows the same
  identity rules for that event only and leaves the saved scope unchanged.
- Default request metadata contains the method and page origin/path. Query strings,
  fragments, the referrer and user agent are omitted from this metadata. Stack
  frame file names also omit query strings and fragments. Review any sensitive
  path segments and explicitly supplied data, including messages, URLs and extras.
- Scope history retains the most recent 100 breadcrumbs. Keep individual entries
  small and call `clearBreadcrumbs()` when they are no longer needed.
- Exclude this SDK's Store and Envelope URLs from HTTP logging wrappers that
  report to the same SDK. Logging its own requests can cause recursive uploads.
- An exception without a readable stack still reports its name and message.
  BigInts serialize as decimal strings. Cyclic data returns a local code 400.
  Remove cyclic scope values before capturing another event.

## Install

### Using unpkg CDN

#### Use the latest version file
```html
<script type="text/javascript" src="https://unpkg.com/sentry-javascript/dist/index.js"></script>
```

#### Use the specified version file (recommended)
```html
<script type="text/javascript" src="https://unpkg.com/sentry-javascript@1.0.3/dist/index.js"></script>
```

### Using npm
```bash
npm install sentry-javascript --save
```

### Using yarn
```bash
yarn add sentry-javascript
```

## Usage

### Initialization

#### ESM
```js
import * as Sentry from 'sentry-javascript'

Sentry.init({
  dsn: '_your_sentry_dsn'
})
```

#### CommonJS
```js
const Sentry = require('sentry-javascript')

Sentry.init({
  dsn: '_your_sentry_dsn'
})
```

#### Usage of CDN resource
```js
window.Sentry.init({
  dsn: '_your_sentry_dsn'
})
```

### Capture message

The current operation must be performed after initialization.

```js
Sentry.captureMessage('Something went wrong')
```

### Capture exception

The current operation must be performed after initialization.

```js
try {
  /* something to do */
  aFunctionThatMightFail()
} catch(e) {
  Sentry.captureException(e)
}
```

### Configure scope

The current operation must be performed after initialization.

```js
Sentry.configureScope((scope) => {
  // for instance, add custom tags or inform Sentry about the currently authenticated user
  scope.setUser({
    id: '666',
    email: 'john.doe@example.com'
  })
  scope.setTag('my-tag', 'my value')
})
```

## Method

### Initialization
#### Sentry.init(options)

| parameter | description | type | required | default value |
|---|---|---|---|---|
| options | Sentry Initializes the configuration item object of the log. service | object | ✅ | - |

##### **options** parameter configuration items

| parameter | description | type | required | default value |
|---|---|---|---|---|
| dsn | DSN for the Sentry logging service, the DSN tells the SDK where to send the events (available through the configuration backend).| string | ✅ | - |
| enabled | Whether to allow data to be reported. | boolean | ❌ | true |
| debug | If debugging is enabled, the SDK will attempt to print out useful debugging information if something goes wrong while sending an event. Keep debugging off in production. | boolean | ❌ | false |
| envelope | Whether to use the envelope interface to report data, see [Envelopes](https://develop.sentry.dev/sdk/envelopes/) and [Store Endpoint](https://develop.sentry.dev/sdk/store/) for details. | boolean | ❌ | true |
| environment | Environments that send log data, a version can be associated with multiple environments to separate them in the user interface (e.g. staging vs prod or other similar comparisons). | string | ❌ | production |
| release | Version number, suggested format **my-project-name@1.0.0**. | string | ❌ | - |

##### Return value
None

### Capture message

#### Sentry.captureMessage(message, options)

| parameter | description | type | required | default value |
|---|---|---|---|---|
| message | Message to be sent. | string | ✅ | - |
| options | When passed in as a string, it can only be used as a log level, the available values are fatal \| error \| warning \| info \| debug; when passed in as an object, it is used as an optional parameter configuration item, see [configuration item description](#the-options-of-capture-methods) for details. | string/object | ❌ | - |

#### Return value
Promise\<SentrySDKResponse\>

### Capture exception

#### Sentry.captureException(err, options)

| parameter | description | type | required | default value |
|---|---|---|---|---|
| err | Instance of a standard Error, see [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) for details. | object | ✅ | - |
| options | An optional parameter configuration item, see [configuration item description](#the-options-of-capture-methods) for details. | object | ❌ | - |

#### Return value
Promise\<SentrySDKResponse\>

### Configure scope

#### Sentry.configureScope(callback)

| parameter | description | type | required | default value |
|---|---|---|---|---|
| callback | Global scope callback function. | funciton | ✅ | - |

#### Return value
None

#### Description of the global Scope object

>The following methods are provided.

##### Set user information

**`setUser(options)`**

| parameter | description | type | required | default value |
|---|---|---|---|---|
| options | User information object, see [User Definition](https://develop.sentry.dev/sdk/event-payloads/user/) for details. | object | ✅ | - |

```js
Sentry.configureScope((scope) => {
  // clear user information
  scope.setUser(null)
  // set user information
  scope.setUser({
    id: '666',
    email: 'john.doe@example.com'
  })
})
```

##### Set tags

**setTag(key, value)**

| parameter | description | type | required | default value |
|---|---|---|---|---|
| key | Tag name. | string | ✅ | - |
| value | Tag value. | string | ✅ | - |

```js
Sentry.configureScope((scope) => {
  scope.setTag('my-tag', 'my value')
})
```
##### Remove tag

**removeTag(key)**

| parameter | description | type | required | default value |
|---|---|---|---|---|
| key | Tag name. | string | ✅ | - |

```js
Sentry.configureScope((scope) => {
  scope.removeTag('my-tag')
})
```

##### Set extra data

**setExtra(key, value)**

| parameter | description | type | required | default value |
|---|---|---|---|---|
| key | Extra data name. | string | ✅ | - |
| value | Extra data value. | any | ✅ | - |

```js
Sentry.configureScope((scope) => {
  scope.setExtra('my-extra', {
    'key1': 'value1',
    'key2': 'value2'
  })
})
```
##### Remove extra data

**removeExtra(key)**

| parameter | description | type | required | default value |
|---|---|---|---|---|
| key | Extra data name. | string | ✅ | - |

```js
Sentry.configureScope((scope) => {
  scope.removeExtra('my-extra')
})
```

##### Set log level

**setLevel(level)**

| parameter | description | type | required | default value |
|---|---|---|---|---|
| level | Log level, the available values are fatal \| error \| warning \| info \| debug | string | ✅ | - |

```js
Sentry.configureScope((scope) => {
  scope.setLevel('debug')
  Sentry.captureMessage('Something went wrong')
})
```

##### Add breadcrumb record

**addBreadcrumb**
| parameter | description | type | required | default value |
|---|---|---|---|---|
| breadcrumb | breadcrumb record | object | ✅ | - |

```js
Sentry.configureScope((scope) => {
  scope.addBreadcrumb({
    "timestamp": "2023-06-19T06:56:32.306Z",
    "message": "Something happened",
    "category": "log",
    "data": {
      "foo": "bar",
      "blub": "blah"
    }
  })
})
```

##### Clear breadcrumb records

**clearBreadcrumbs**

```js
Sentry.configureScope((scope) => {
  // clear the previous scope breadcrumb records
  scope.clearBreadcrumbs()
  // add breadcrumb record
  scope.addBreadcrumb({
    "timestamp": "2023-06-19T06:56:55.266Z",
    "type": "navigation",
    "data": {
      "from": "/login",
      "to": "/dashboard"
    }
  })
})
```

##### Clear the global scope configuration

**clear()**

```js
Sentry.configureScope((scope) => {
  // clear the previous scope configuration
  scope.clear()
  // set new tag
  scope.setTag('new-tag', 'new value')
})
```

### The options of capture methods

This configuration note is only for `Sentry.captureMessage` and `Sentry.captureException`.

| parameter | description | type | required | default value |
|---|---|---|---|---|
| event_id | Hexadecimal string representing a uuid4 value. The length is exactly 32 characters. Dashes are not allowed. Has to be lowercase. | string | ❌ | - |
| message | Message to be sent，see [Message Definition](https://develop.sentry.dev/sdk/event-payloads/message/) for details. If this parameter is configured with a legal value, it will take precedence over the `message` parameter of the **Sentry.captureMessage** method. | string/object | ❌ | - |
| level | Log level, the available values are fatal \| error \| warning \| info \| debug. The default value of the `Sentry.captureMessage` method is **info**, and the default value of the `Sentry.captureException` method is **error**. | string | ❌ | - |
| type | Event type for recording errors, see [Type Definition](https://develop.sentry.dev/sdk/event-payloads/types/) for details. | string | ❌ | event |
| exception | Specify the exception or error that occurred in the program, see [Exception Definition](https://develop.sentry.dev/sdk/event-payloads/exception/) for details. | object | ❌ | - |
| request | The Request interface contains information on a HTTP request related to the event. In client SDKs, this can be an outgoing request, or the request that rendered the current web page, see [Request Definition](https://develop.sentry.dev/sdk/event-payloads/request/) for details. | object | ❌ | - |
| user | Current authenticated user information, see [User Definition](https://develop.sentry.dev/sdk/event-payloads/user/) for details. | object | ❌ | `{ip_address: '{{auto}}'}` |
| tags | A map or list of tags for this event. Each tag must be less than 200 characters, see [Event Payloads](https://develop.sentry.dev/sdk/event-payloads/) for details. | object | ❌ | - |
| extra | An arbitrary mapping of additional metadata to store with the event, see [Event Payloads](https://develop.sentry.dev/sdk/event-payloads/) for details. | object | ❌ | - |
| breadcrumbs | A list of breadcrumb records to describe the track of events，see [Breadcrumbs Definition](https://develop.sentry.dev/sdk/event-payloads/breadcrumbs/) for details. | array | ❌ | - |

### Return value description of capture method

**Before reading this return value description, you need to understand the predefined [SDK envelope](#sdk-envelope).**

This return value description is only for results sent successfully using `Sentry.captureMessage` and `Sentry.captureException`.

| key | description | type |
|---|---|---|
| id | Event identifier. | string |


## SDK envelope

The predefined SDK envelope is essentially a data of type object, and the following is a description of its structure.

| key | description | type | default value |
|---|---|---|---|
| code | Error code. | number | - |
| data | Communication data, any meaningful data will be given in this field. | object | null |
| message | Tip message | string | - |

### Error Code Description

| error code | description |
|---|---|
| 0 | Success |
| 400 | Bad request. Usually it is some call and passed parameter error that causes. |
| 413 | Request content too large. For example, if the data sent is too large, the current SDK limits it to a maximum of **20MB**. |
| 429 | Too many requests. It is usually the service itself that responds because the concurrent load is too high. |
| 500 | Network errors, timeouts, invalid JSON acknowledgements or HTTP 500. Inspect the message to distinguish them. |
| 10001 | The current SDK is set to disable sending data. |

Both transports use a 10-second deadline per attempt, including the response
body. A network failure or timeout before receiving HTTP status, or an HTTP
5xx, allows one retry after one second. Retries reuse the same request body
and any supplied `event_id`. If the server accepts a request but the response
never arrives, delivery can still be duplicated.

After a 4xx the SDK returns the HTTP status without retrying. After a 2xx
it never repeats the upload, even if reading the response fails. HTTP 204
and an empty JSON object (`{}`) succeed with null data. Other 2xx responses
must return JSON with a nonblank
string `id`. A missing or unreadable acknowledgement returns code 500. The
event may already have been stored.

### How to open the envelope properly to get the data

This is a demo to get the event id.
```js
import * as Sentry from 'sentry-javascript'

const getEventId = async () => {
  const res = await Sentry.captureMessage('Something went wrong')
  let eventId = ''
  if (res.code === 0 && res.data && res.data.id) {
    eventId = res.data.id
  }
  return eventId
}
const eventId = await getEventId()
console.log('current event id is: ' + eventId)
// output `current event id is: xxxxxxxx`
```

## TypeScript Support

The module naturally supports TypeScript, and here is a demo.

```ts
import * as Sentry from 'sentry-javascript'
import type { SentrySDKResponse } from 'sentry-javascript'

const getCaptureStatus = async (): Promise<string> => {
  const res: SentrySDKResponse = await Sentry.captureMessage('Something went wrong')
  let status = 'fail'
  if (res.code === 0 && res.data && res.data.id) {
    status = 'success'
  }
  return status
}
const status = await getCaptureStatus()
console.log('current data capture is ' + status)
// output `current data capture is success`
```

## Development

Use Node.js 24. The lockfile pins versions and integrities. The registry override
downloads those same packages from npm. Installation scripts are disabled to
avoid modifying local Git hooks.

```sh
npm ci --ignore-scripts --no-audit --registry=https://registry.npmjs.org --replace-registry-host=always
npm run typecheck
npm run build
npm test
npm pack --dry-run --ignore-scripts
```

Tests load the built files with simulated browser APIs and send no live events.
The CI workflow also installs the tarball in an empty project, runs the same
tests there and checks TypeScript consumers in both module formats. Rebuild
after changing the package version so emitted events report that version.

## License
sentry-javascript is [MIT licensed](https://github.com/AmoyDreamer/sentry-javascript/blob/master/LICENSE).
