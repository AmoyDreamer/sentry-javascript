## Unreleased

* Keep partial profile updates for matching stable IDs. Include the ID on every update, including per-event overrides. Account changes, missing IDs on replacement and logout clear the previous account's context.
* Clear scope and project settings on DSN changes or recovery from invalid configuration. Keep explicitly disabled uploads off until re-enabled.
* Reduce default page metadata and omit query strings and fragments from frame filenames.
* Support DSN ports and deployment prefixes. Bound retries and handle stalled or invalid responses.
* Prevent repeat uploads after a 2xx or 4xx when reading the response fails. Accept a string event ID, an empty JSON object or HTTP 204 as acknowledgement.
* Capture errors without stacks, encode BigInt values as decimal strings and return code 400 for unserializable events.
* Retain the newest 100 scope breadcrumbs.
* Fix CommonJS loading and declarations, and report the package version in both protocols.

## 1.0.3 (Sep 3, 2023)

* Fix issue with incorrect validation of data validity of `level` field within `addBreadcrumb` method

## 1.0.2 (Jun 19, 2023)

* Add `addBreadcrumb` and `clearBreadcrumbs` scope methods
* Update `captureMessage` and `captureException` methods, support breadcrumbs configuration

## 1.0.1 (March 21, 2023)

* Update README

## 1.0.0 (March 21, 2023)

* Initial public release
