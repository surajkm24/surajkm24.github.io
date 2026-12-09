// Moves the soft glow inside a card to follow the cursor.
export function initSpotlight() {
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const { left, top } = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - left}px`)
      card.style.setProperty('--my', `${e.clientY - top}px`)
    })
  })
}
