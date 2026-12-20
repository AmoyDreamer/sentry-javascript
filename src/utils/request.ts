import { MAX_RETRIES, RETRY_DELAY } from '../constants'
import type { UploadRequestOptions } from '../types'
import { isSupportedFetch } from './env'
import { sendFetch } from './fetch'
import { sendXHR } from './xhr'
import { isObject } from './type'
import { TransportError } from './response'

// Only retry failed transfers and server errors. A successful upload with a
// malformed acknowledgement must not be posted a second time.
export async function request(options: UploadRequestOptions, canRetry: () => boolean) {
  const send = isSupportedFetch() ? sendFetch : sendXHR
  for (let attempt = 0; ; attempt++) {
    try {
      const { status, body } = await send(options)
      if (status < 200 || status >= 300) {
        throw new TransportError(status, 'HTTP ' + status, !status || status >= 500)
      }
      if (status === 204) return null
      let result
      try {
        result = JSON.parse(body)
      } catch {
        throw new TransportError(500, 'Invalid JSON response', false)
      }
      // Relay omits the id field when an envelope has no event ID.
      if (isObject(result) && Object.keys(result).length === 0) return null
      if (typeof result?.id !== 'string' || !result.id.trim()) {
        throw new TransportError(500, 'Missing event ID in response', false)
      }
      return result
    } catch (error) {
      if (attempt >= MAX_RETRIES || !(error instanceof TransportError) || !error.retryable) throw error
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY))
      if (!canRetry()) throw error
    }
  }
}
