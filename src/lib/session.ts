const SESSION_KEY = 'villain-test:session-id'

export function getSessionId(): string {
  if (typeof window === 'undefined') return ''
  const existing = window.localStorage.getItem(SESSION_KEY)
  if (existing) return existing
  const fresh = crypto.randomUUID()
  window.localStorage.setItem(SESSION_KEY, fresh)
  return fresh
}
