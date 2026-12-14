const CHATLING_URL = 'https://share.chatling.ai/s/AL9CNZPTE2z4XqJ'
const STORAGE_KEY = 'em.foundation.emma.visitors.v1'

const form = document.getElementById('registration')
const input = document.getElementById('linkedin')
const status = document.getElementById('status')

function normalizeProfileUrl(value) {
  let url

  try {
    url = new URL(value.trim())
  } catch {
    throw new Error('Enter your complete public LinkedIn profile URL.')
  }

  const validHost = url.hostname === 'linkedin.com' ||
    url.hostname === 'www.linkedin.com'
  const validPath = /^\/in\/[A-Za-z0-9_%.-]+\/?$/.test(url.pathname)

  if (url.protocol !== 'https:' || !validHost || !validPath) {
    throw new Error('Use a profile URL in the form https://www.linkedin.com/in/your-profile/.')
  }

  return `https://www.linkedin.com${url.pathname.replace(/\/$/, '')}/`
}

function readRegistry() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : {}
}

function createVisitorId() {
  if (crypto.randomUUID) {
    return `v-${crypto.randomUUID().replaceAll('-', '')}`
  }

  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return `v-${Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')}`
}

function registerLocalVisit(profileUrl) {
  const registry = readRegistry()
  const key = profileUrl.toLowerCase()
  const now = new Date().toISOString()

  const visitor = registry[key] || {
    visitorId: createVisitorId(),
    profileUrl,
    firstSeenAt: now,
    visitCount: 0
  }

  visitor.lastSeenAt = now
  visitor.visitCount += 1
  registry[key] = visitor

  localStorage.setItem(STORAGE_KEY, JSON.stringify(registry))
  return visitor
}

form.addEventListener('submit', event => {
  event.preventDefault()
  status.textContent = ''

  try {
    const profileUrl = normalizeProfileUrl(input.value)
    const visitor = registerLocalVisit(profileUrl)
    const chatUrl = new URL(CHATLING_URL)
    chatUrl.searchParams.set('visitor', visitor.visitorId)

    const link = document.createElement('a')
    link.href = chatUrl.toString()
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = 'Open EM•MA'

    status.replaceChildren(
      document.createTextNode(
        `Visitor ID: ${visitor.visitorId} · Local visits: ${visitor.visitCount}. `
      ),
      link,
      document.createTextNode(' (opens in a new tab)')
    )

    const chatWindow = window.open('about:blank', '_blank')
    if (chatWindow) {
      chatWindow.opener = null
      chatWindow.location = chatUrl.toString()
    } else {
      status.append(document.createTextNode(' Your browser blocked the new tab; use Open EM•MA above.'))
    }
  } catch (error) {
    status.textContent = error.message || 'Registration could not be completed in this browser.'
  }
})