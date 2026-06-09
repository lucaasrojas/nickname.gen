export type CheckResult = 'available' | 'taken' | 'unknown'

const TIMEOUT = 5000

async function fetchWithTimeout(url: string, opts: RequestInit = {}): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT)
  try {
    const res = await fetch(url, { ...opts, signal: controller.signal })
    return res
  } finally {
    clearTimeout(timer)
  }
}

// ── GitHub — official REST API, most reliable ────────────────────────────────
async function checkGitHub(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${username}`, {
      headers: { 'Accept': 'application/vnd.github.v3+json', 'User-Agent': 'nickname-gen' },
      next: { revalidate: 60 },
    })
    if (res.status === 404) return 'available'
    if (res.status === 200) return 'taken'
    return 'unknown'
  } catch { return 'unknown' }
}

// ── Reddit — public JSON endpoint ────────────────────────────────────────────
async function checkReddit(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(`https://www.reddit.com/user/${username}/about.json`, {
      headers: { 'User-Agent': 'nickname-gen/1.0' },
      next: { revalidate: 60 },
    })
    if (res.status === 404) return 'available'
    if (res.status === 200) {
      const data = await res.json()
      // suspended/deleted accounts still return 200 with error field
      if (data?.error === 404) return 'available'
      return 'taken'
    }
    return 'unknown'
  } catch { return 'unknown' }
}

// ── Twitch — profile page HEAD check ─────────────────────────────────────────
async function checkTwitch(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(`https://www.twitch.tv/${username}`, {
      method: 'HEAD',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; nickname-gen/1.0)' },
      next: { revalidate: 60 },
    })
    // Twitch returns 200 for all users (even non-existent), check via GET + content
    // Better: use the undocumented gql endpoint to check channel existence
    if (res.status === 404) return 'available'
    // Ambiguous — try GQL
    return 'unknown'
  } catch { return 'unknown' }
}

async function checkTwitchGQL(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout('https://gql.twitch.tv/gql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Client-Id': 'kimne78kx3ncx6brgo4mv6wki5h1ko', // public web client id
      },
      body: JSON.stringify([{
        operationName: 'GetUserID',
        variables: { login: username },
        extensions: { persistedQuery: { version: 1, sha256Hash: 'bf6c594605caa0c63522e690cb2590a0' } },
      }]),
      next: { revalidate: 60 },
    })
    if (!res.ok) return 'unknown'
    const data = await res.json()
    const user = data?.[0]?.data?.user
    if (user === null) return 'available'
    if (user?.id)      return 'taken'
    return 'unknown'
  } catch { return 'unknown' }
}

// ── Instagram — profile page scrape (fragile, may 429) ───────────────────────
async function checkInstagram(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(`https://www.instagram.com/${username}/`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html',
      },
      next: { revalidate: 60 },
    })
    if (res.status === 404) return 'available'
    if (res.status === 200) return 'taken'
    if (res.status === 429) return 'unknown'
    return 'unknown'
  } catch { return 'unknown' }
}

// ── TikTok — profile page scrape (fragile) ───────────────────────────────────
async function checkTikTok(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(`https://www.tiktok.com/@${username}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html',
      },
      next: { revalidate: 60 },
    })
    if (res.status === 404) return 'available'
    if (res.status === 200) return 'taken'
    return 'unknown'
  } catch { return 'unknown' }
}

// ── Twitter/X — profile page scrape (heavy rate limiting) ────────────────────
async function checkTwitter(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(`https://x.com/${username}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html',
      },
      next: { revalidate: 60 },
    })
    if (res.status === 404) return 'available'
    if (res.status === 200) return 'taken'
    return 'unknown'
  } catch { return 'unknown' }
}

// ── Steam — resolveVanityURL API (public) ────────────────────────────────────
async function checkSteam(username: string): Promise<CheckResult> {
  try {
    const res = await fetchWithTimeout(
      `https://api.steampowered.com/ISteamUser/ResolveVanityURL/v0001/?vanityurl=${username}`,
      { next: { revalidate: 60 } }
    )
    if (!res.ok) return 'unknown'
    const data = await res.json()
    const code = data?.response?.success
    if (code === 42) return 'available'  // no match
    if (code === 1)  return 'taken'
    return 'unknown'
  } catch { return 'unknown' }
}

// ── Dispatcher ───────────────────────────────────────────────────────────────
export async function checkUsername(platform: string, username: string): Promise<CheckResult> {
  switch (platform) {
    case 'github':    return checkGitHub(username)
    case 'reddit':    return checkReddit(username)
    case 'twitch':    return checkTwitchGQL(username)
    case 'instagram': return checkInstagram(username)
    case 'tiktok':    return checkTikTok(username)
    case 'twitter':   return checkTwitter(username)
    case 'steam':     return checkSteam(username)
    default:          return 'unknown'
  }
}
