const { TextDecoder, TextEncoder } = require('node:util')

Object.assign(globalThis, { TextDecoder, TextEncoder })

globalThis.fetchAPI = () => ['17:00', '18:00', '19:00']
