import type { Register } from 'claude-code'

const MARKER = '/tmp/plus-menu-mod-loaded.log'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'plus-menu-check',
      description: 'Confirms the plus-menu-mod test mod is loaded',
    })
    $.ui.toast('plus-menu-mod loaded')
    $.ui.status('plus-menu-mod: loaded')
    try {
      await $.fs.write(MARKER, `loaded ${new Date().toISOString()}\n`)
    } catch {
      // The marker is only a convenience; the slash command is the real check.
    }

    return next(e)
  })

  on('command.run', { command: 'plus-menu-check' }, () => ({
    text: 'plus-menu-mod is loaded in this session.',
  }))
}
