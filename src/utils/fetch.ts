import { REQUEST_TIMEOUT } from '../constants'
import type { UploadRequestOptions } from '../types'
import { TransportError } from './response'

export async function sendFetch({ url, headers, payload }: UploadRequestOptions) {
  const controller = new AbortController()
  let received = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new TransportError(500, received ? 'Response body timed out' : 'Request timed out', !received))
      controller.abort()
    }, REQUEST_TIMEOUT)
  })
  try {
    // Keep the deadline active until the body has also been consumed.
    const transfer = window.fetch(url, {
      method: 'POST', headers, body: payload, signal: controller.signal
    }).then(async res => {
      // After a 2xx the event may already be stored, even if reading fails.
      received = true
      const body = res.ok && res.status !== 204 ? await res.text() : ''
      return { status: res.status, body }
    })
    return await Promise.race([transfer, deadline])
  } catch (error) {
    if (error instanceof TransportError) throw error
    throw new TransportError(500, received ? 'Could not read response body' : 'Network error', !received)
  } finally {
    clearTimeout(timer)
  }
}
