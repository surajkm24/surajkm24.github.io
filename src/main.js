import './css/base.css'
import './css/layout.css'
import './css/sections.css'
import './css/responsive.css'

import { initTheme } from './js/theme.js'
import { initSpotlight } from './js/spotlight.js'
import { initReveal } from './js/reveal.js'
import { initNavHighlight } from './js/nav.js'

document.getElementById('year').textContent = new Date().getFullYear()

initTheme()
initSpotlight()
initReveal()
initNavHighlight()
