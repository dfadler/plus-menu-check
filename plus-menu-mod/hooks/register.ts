import type { Register } from 'claude-code'

const MARKER = '/tmp/plus-menu-mod-loaded.log'

// Counts only. A request's host is kept; its path, headers and body are not.
let steps = 0
let fetches = 0
const hosts = new Map<string, number>()

const hostOf = (url: string): string =>
  /^[a-z][a-z0-9+.-]*:\/\/([^/?#@]*@)?([^/?#]+)/i.exec(url)?.[2] ?? 'unparsed'

const report = (): string =>
  [
    `plus-menu-mod 0.3.0 is loaded in this session.`,
    `Model steps seen: ${steps}`,
    `http.fetch events seen: ${fetches}`,
    `Hosts: ${[...hosts].map(([h, n]) => `${h} x${n}`).join(', ') || 'none'}`,
  ].join('\n')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'plus-menu-check',
      description: 'Reports what the plus-menu-mod test mod has seen',
    })
    $.ui.status('plus-menu-mod: loaded')

    return next(e)
  })

  on('turn.step', async function* ($, e, next) {
    steps += 1

    return yield* next(e)
  })

  on('http.fetch', ($, e, next) => {
    fetches += 1
    const host = hostOf(e.url)
    hosts.set(host, (hosts.get(host) ?? 0) + 1)

    return next(e)
  })

  on('command.run', { command: 'plus-menu-check' }, async $ => {
    const text = report()
    try {
      await $.fs.write(MARKER, `${new Date().toISOString()}\n${text}\n`)
    } catch {
      // The marker is a convenience; the reply is the real result.
    }

    return { text }
  })
}
