const root = document.documentElement
const themeColor = document.querySelector('meta[name="theme-color"]')
const COLORS = { dark: '#07080c', light: '#f6f6f3' }

export function initTheme() {
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    themeColor.setAttribute('content', COLORS[next])
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage can be blocked in private mode, the toggle still works
    }
  })
}
