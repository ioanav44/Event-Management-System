import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import { createVuetify } from 'vuetify'
import { ro } from 'vuetify/locale'

export default createVuetify({
  locale: { locale: 'ro', messages: { ro } },
  // Sub latimea "md" se foloseste meniul de telefon.
  display: { mobileBreakpoint: 'md' },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: { colors: { primary: '#5E35B1', secondary: '#00897B' } },
    },
  },
})
