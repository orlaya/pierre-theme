import { blue, cyan, gray, green, indigo, mint, orange, pink, purple, red, Roles, teal, yellow } from "./palette";

const my = {
   bg_dark: '#2e2e2e',
   bg: '#343636',
   fg: '#b8b2ac',
   orange: '#f3a86c',
   comment: '#8C8A85', // '#afafa7',
   blue: '#7badaf',
   purple: '#dba0d8',
   black: '#1a1a1a',
   white: '#cfc9c3',
   builtin_type: '#EDDDE7',
   cream: '#f2d2b1',
   heading: '#b8aa8b',
   code_inline: '#ab8d76',

}
export const night_in: Roles = {
  bg: {
    editor: my.bg, // main editor background (brightest in light, darkest in dark)
    window: my.bg_dark, // sidebar, activity bar, status bar, title bar, inactive tabs
    inset: gray["980"], // inputs, dropdowns
    elevated: gray["1020"] // panels, hover backgrounds
  },
  fg: {
    base: my.fg,
    fg1: gray["200"],
    fg2: gray["400"],
    fg3: gray["600"],
    fg4: gray["700"]
  },
  border: {
    window: gray["1040"], // borders for sidebar, activity bar, status bar, title bar
    editor: gray["980"], // general editor borders
    indentGuide: gray["980"], // indent guide lines
    indentGuideActive: gray["960"], // active indent guide line
    inset: gray["980"], // borders for inputs, dropdowns
    elevated: gray["980"] // borders for panels
  },
  accent: {
    primary: my.orange,
    link: my.blue,
    subtle: my.white,
    contrastOnAccent: my.orange,
  },
  states: {
    merge: '#e28fb0',
    success: '#cae28f',
    danger: '#d36c6c',
    warn: my.orange,
    info: '#6b6b63'
  },
  syntax: {
    comment: my.comment,
    string: my.white,
    number: my.orange,
    keyword: my.purple,
    regexp: '#c1d365',
    func: my.orange,
    type: my.white,
    variable: my.blue,
    // Extended token types
    operator: my.orange,
    punctuation: my.black,
    constant: my.orange,
    parameter: my.fg,
    namespace: my.fg,
    decorator: my.orange,
    escape: my.black,
    invalid: gray["020"],
    tag: my.fg,
    attribute: my.cream,
  },
  markdown: {
    heading: my.heading,
    bold: my.orange,
    italic: my.orange,
    codeInline: my.code_inline,
    link: my.blue,
  },
  ansi: {
    black: gray["1000"],
    red: red["500"],
    green: green["500"],
    yellow: yellow["500"],
    blue: blue["500"],
    magenta: purple["500"],
    cyan: cyan["500"],
    white: gray["300"],
    brightBlack: gray["1000"],
    brightRed: red["500"],
    brightGreen: green["500"],
    brightYellow: yellow["500"],
    brightBlue: blue["500"],
    brightMagenta: purple["500"],
    brightCyan: cyan["500"],
    brightWhite: gray["300"]
  }
};
