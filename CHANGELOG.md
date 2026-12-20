## 2.0.0

[Migration guide](./README.md#upgrading-from-103) · [Implementation changes](https://github.com/AmoyDreamer/sentry-javascript/pull/1)

### Breaking changes

- Partial user updates now require a matching stable ID. Replacing an existing user with a different or missing ID clears the old profile, tags, extras and breadcrumbs. Signing out clears them too. A per-event user follows the same isolation rules without changing the saved scope.
- Changing the DSN resets the scope and project settings. An invalid DSN stops uploads. A valid DSN discards context saved during the invalid configuration. Explicitly disabled uploads stay off until re-enabled.
- Default page metadata omits query strings, fragments, referrers and user agents. Stack frame filenames omit queries and fragments. The scope retains the newest 100 breadcrumbs.
- Capture results preserve HTTP error statuses. A successful response requires HTTP 204 or another 2xx status with an empty JSON object or a JSON object containing a nonblank string `id`. Check `code === 0` even when `data` is null.
- Use the package root for module imports. The npm archive includes the browser build, module builds, declarations and documentation. Source files and build tooling are excluded.

### Added

- Support explicit DSN ports and deployment prefixes for both Store and Envelope.
- Report exceptions without a readable stack. Serialize BigInts as decimal strings and return local code `400` for events that cannot be serialized.

### Fixed

- Generate an event ID when omitted and reuse it on retry for both Envelope and Store. Caller-supplied IDs are preserved.
- Apply a 10-second deadline per attempt. Retry once after one second on eligible network failures and 5xx responses. Never resend after a 2xx or 4xx status, including when the response body fails.
- Cancel pending retries when uploads are disabled or the DSN changes or becomes invalid. Already sent requests can still complete.
- Fix CommonJS loading and provide declarations for both module formats. Include the package version in both reporting protocols.

## 1.0.3 (Sep 3, 2023)

* Fix issue with incorrect validation of data validity of `level` field within `addBreadcrumb` method

## 1.0.2 (Jun 19, 2023)

* Add `addBreadcrumb` and `clearBreadcrumbs` scope methods
* Update `captureMessage` and `captureException` methods, support breadcrumbs configuration

## 1.0.1 (March 21, 2023)

* Update README

## 1.0.0 (March 21, 2023)

* Initial public release
