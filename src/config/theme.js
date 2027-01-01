// Colour and font tokens. Key names come from the Business Website master and become
// CSS variables (--gym-<key>). `red` is the master's accent slot; here it holds olive.
export const theme = {
  carbon: '#252724', // deep charcoal: text, dark sections
  graphite: '#30332F', // raised dark surfaces (dialogs, cards on charcoal)
  canvas: '#F4F1E9', // warm ivory page background
  red: '#737B65', // muted olive accent (lines, numbers, status)
  'red-dark': '#5A6150', // darker olive for buttons and small accent text
  white: '#FFFFFF',
  muted: '#B9B4AA', // secondary text on charcoal
  'ink-muted': '#5F6159', // secondary text on ivory
  line: '#454842', // lines on charcoal
  'paper-line': '#D8D2C7', // soft stone lines on ivory
  green: '#A7B190', // open-now dot
  display: '"Instrument Serif", "Times New Roman", serif',
  body: '"Manrope", system-ui, sans-serif',
  // Arabic fonts, used when the page is in Arabic.
  'display-ar': '"Noto Naskh Arabic", "Instrument Serif", serif',
  'body-ar': '"IBM Plex Sans Arabic", "Manrope", system-ui, sans-serif',
};
