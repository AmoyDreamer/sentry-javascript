import { REQUEST_TIMEOUT } from '../constants'
import type { UploadRequestOptions } from '../types'
import { TransportError } from './response'

export function sendXHR({ url, headers, payload }: UploadRequestOptions) {
  return new Promise<{ status: number, body: string }>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', url)
    xhr.timeout = REQUEST_TIMEOUT
    // On timeout/error XHR resets status to zero. Preserve any status we
    // already received so request() can apply its normal HTTP retry policy.
    let status = 0
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 2) status = xhr.status
    }
    function interrupted(message: string) {
      if (status === 204 || status >= 300) {
        resolve({ status, body: '' })
      } else {
        reject(new TransportError(500, message, !status))
      }
    }
    xhr.ontimeout = () => interrupted(status ? 'Response body timed out' : 'Request timed out')
    xhr.onabort = () => reject(new TransportError(500, 'Request aborted', false))
    xhr.onerror = () => interrupted(status ? 'Could not read response body' : 'Network error')
    xhr.onload = () => resolve({ status: xhr.status, body: xhr.response })
    for (const key of Object.keys(headers)) xhr.setRequestHeader(key, headers[key])
    xhr.send(payload)
  })
}
