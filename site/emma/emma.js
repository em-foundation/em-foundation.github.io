const REGISTER_URL = 'https://emma-register.bob-57d.workers.dev/'
const CHATLING_URL = 'https://share.chatling.ai/s/AL9CNZPTE2z4XqJ'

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

    const validHost =
        url.hostname === 'linkedin.com' || url.hostname === 'www.linkedin.com'
    const validPath = /^\/in\/[A-Za-z0-9_%.-]+\/?$/.test(url.pathname)

    if (url.protocol !== 'https:' || !validHost || !validPath) {
        throw new Error(
            'Use a profile URL in the form https://www.linkedin.com/in/your-profile/.',
        )
    }

    return `https://www.linkedin.com${url.pathname.replace(/\/$/, '')}/`
}

const button = form.querySelector('button[type="submit"]')

form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (button.disabled) return
    status.textContent = ''

    let profileUrl
    try {
        profileUrl = normalizeProfileUrl(input.value)
    } catch (error) {
        status.textContent = error.message
        return
    }

    button.disabled = true
    input.disabled = true
    status.textContent = 'Registering…'

    try {
        const resp = await fetch(REGISTER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                profileUrl,
                entryUrl: window.location.href,
            }),
            credentials: 'omit',
            cache: 'no-store',
        })

        if (!resp.ok)
            throw new Error(
                'Registration temporarily unavailable. Please try again.',
            )

        const { chatUrl } = await resp.json()
        const url = new URL(chatUrl)
        const target = new URL(CHATLING_URL)

        if (
            url.origin !== target.origin ||
            url.pathname !== target.pathname ||
            !/^v-[a-f0-9]{32}\.[1-9][0-9]*$/.test(
                url.searchParams.get('visitor') || '',
            )
        ) {
            throw new Error('Invalid conversation link.')
        }

        const chat = new URL('./chat.html', location.href)
        chat.searchParams.set('visitor', url.searchParams.get('visitor'))

        const link = document.createElement('a')
        link.href = chat.href
        link.textContent = 'Open EM•MA'
        status.replaceChildren(document.createTextNode('Opening EM•MA… '), link)
        window.location.assign(chat.href)
    } catch (error) {
        status.textContent =
            error.message || 'Registration temporarily unavailable.'
    } finally {
        button.disabled = false
        input.disabled = false
    }
})
