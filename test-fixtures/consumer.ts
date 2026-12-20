import * as Sentry from 'sentry-javascript'

Sentry.init({ dsn: 'https://key@logs.invalid/42' })
Sentry.configureScope(scope => scope.setUser({ id: 1 }))
const result: Promise<Sentry.SentrySDKResponse> = Sentry.captureMessage('hello')
