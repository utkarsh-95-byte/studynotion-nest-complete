import { useEffect, useState } from 'react'
import { axiosInstance } from './apiConnector'

const api = '/api/v1'

export async function request(path, valid, body, signal) {
  const { data } = await axiosInstance({
    url: api + path, method: body === undefined ? "GET" : "POST", data: body, signal,
    timeout: 10000,
  })
  if (!valid(data)) throw new Error("Invalid response")
  return data
}

function message(error) {
  switch (error.response?.status) {
    case 401: return "Your session expired. Sign out and sign in again."
    case 403: return "This account cannot perform that action."
    case 404: return "That item is no longer available."
    case 409: return "The action could not be applied to the current state. Refresh and check your selection."
    default: return "The request could not be completed. Try again."
  }
}

export function useRemote(path, valid) {
  const [result, setResult] = useState(null)
  const [revision, setRevision] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    request(path, valid, undefined, controller.signal).then(
      (data) => { if (!controller.signal.aborted) setResult({ data }) },
      (error) => { if (!controller.signal.aborted) setResult({ error: message(error) }) },
    )
    return () => controller.abort()
  }, [path, valid, revision])
  return { result, refresh: () => { setResult(null); setRevision((value) => value + 1) }, update: (data) => setResult({ data }) }
}

export function useAction() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  async function run(action) {
    setPending(true)
    setError("")
    try {
      await action()
    } catch (failure) {
      setError(message(failure))
    } finally {
      setPending(false)
    }
  }
  return { pending, error, run }
}

