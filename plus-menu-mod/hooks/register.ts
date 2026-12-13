import type { Register } from 'claude-code'

export const register: Register = on => {
  on('session.start', ($, e, next) => {
    $.ui.toast('plus-menu-mod loaded (installed via the + menu)')
    $.ui.status('plus-menu-mod: loaded')
    return next(e)
  })
}
