import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Cobalt Paper の色(正本: hiroki-os/テンプレート/cobalt-paper/cobalt-paper.css)
// 純白は使わず、面はすべて青みの白にする。
// 昼は青みの白の台紙、夜は同じ紙を暗い部屋で見た版。アクセントはコバルト1色。
const { theme, problems } = makeColors({
  label: 'Cobalt Paper',
  roles: { accent: '#1F5FD6', danger: '#A8312A', success: '#1A6B47', warning: '#7A5306', pro: '#5B4BB0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#F3F6FB',
        'surface-1': '#F6F8FC',
        'surface-2': '#F8FAFD',
        'text-primary': '#0A1F45',
        'text-secondary': '#33415C',
        'text-muted': '#56637C',
      },
    },
  },
  dark: {
    roles: { accent: '#5B8DEB', danger: '#F49A92', success: '#6FD3A0', warning: '#F2C46B', pro: '#A99BF0' },
    gray: {
      anchors: {
        'surface-0': '#13171E',
        'surface-1': '#1B212B',
        'surface-2': '#202733',
        'surface-3': '#252D3A',
        'text-primary': '#EAF0FA',
        'text-secondary': '#C3CEE0',
        'text-muted': '#9AA7BC',
      },
    },
  },
})

// 自分の吹き出しは cobalt-50 の地に濃紺の文字。返事は台紙にそのまま置く。
const light = theme.inputs.light as Record<string, string>
const dark = theme.inputs.dark as Record<string, string>
light['bg-user-message'] = '#EAF1FC'
light['text-user-message'] = '#0A1F45'
dark['bg-user-message'] = '#1A2A47'
dark['text-user-message'] = '#EAF0FA'

const COLORS_ONLY: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  colors: theme,
  style: {
    // 本文 15/27、見出しは medium(Cobalt Paper の型の目盛り)
    Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 27 },
    Heading: { fontFamily: ['sans'], fontWeight: 'medium' },
    UserMessage: { radius: 14, paddingX: 16, paddingY: 12 },
    ToolUse: { radius: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.log(set.reason)
      }
    } catch (error) {
      // style を受け付けない版では、色だけ当てる
      $.ui.log(String(error))
      await $.theme.set(COLORS_ONLY)
    }

    return next(e)
  })
}
