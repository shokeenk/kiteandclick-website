// Counts each visitor's requests in memory, which is enough for one server.
export function rateLimit({ max, windowMs }) {
  const visits = new Map()

  setInterval(() => {
    const now = Date.now()
    for (const [ip, { resetAt }] of visits) if (resetAt <= now) visits.delete(ip)
  }, windowMs).unref()

  return (request, response, next) => {
    const ip = visitorIp(request)
    const now = Date.now()
    let visit = visits.get(ip)
    if (!visit || visit.resetAt <= now) {
      visit = { count: 0, resetAt: now + windowMs }
      visits.set(ip, visit)
    }
    visit.count += 1
    if (visit.count <= max) return next()
    response
      .set('Retry-After', String(Math.ceil((visit.resetAt - now) / 1000)))
      .status(429)
      .json({ error: 'too_many_requests' })
  }
}

// Render sits behind Cloudflare, which puts the visitor's address here. Unlike
// X-Forwarded-For, a visitor can't set this one to something else.
const visitorIp = (request) =>
  request.get('cf-connecting-ip') ||
  request.get('x-forwarded-for')?.split(',')[0].trim() ||
  request.socket.remoteAddress
