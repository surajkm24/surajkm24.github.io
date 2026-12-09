// Fades things in as they scroll into view. The content is already in the
// HTML, so search engines and screen readers never depend on this.
export function initReveal() {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !('IntersectionObserver' in window)) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.1 }
  )

  document.querySelectorAll('.head, .card, .company').forEach((el) => {
    el.classList.add('reveal')
    observer.observe(el)
  })
}
