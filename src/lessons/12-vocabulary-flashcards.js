// Flashcards lesson. `VOCAB` is injected at build time from the generated
// <id>.data.json (see .vitepress/config.mts); this lesson never fetches.
const units = VOCAB.units
const fmt = (n) => Number(n).toLocaleString('fa-IR')
const el = (id) => root.querySelector('#' + id)
const doc = globalThis.document

const ui = {
  units: el('fc-units'),
  card: el('fc-card'),
  word: el('fc-word'),
  form: el('fc-form'),
  def: el('fc-def'),
  fa: el('fc-fa-line'),
  progress: el('fc-progress'),
  toggle: el('fc-show-fa'),
  prev: el('fc-prev'),
  next: el('fc-next'),
  done: el('fc-done'),
  restart: el('fc-restart'),
  confetti: el('fc-confetti')
}

let unitIndex = 0
let cardIndex = 0
let flipped = false
let finished = false
let showFa = true
let confettiTimers = []

function syncUnitButtons() {
  const buttons = ui.units.querySelectorAll('.unit-btn')
  buttons.forEach((button, index) => {
    const active = index === unitIndex
    button.classList.toggle('is-active', active)
    button.setAttribute('aria-pressed', String(active))
  })
}

function render() {
  const unit = units[unitIndex]
  const word = unit.words[cardIndex]
  ui.word.textContent = word.word
  ui.form.textContent = word.form
  ui.def.textContent = word.definition
  ui.fa.textContent = word.fa || ''
  ui.fa.hidden = !(showFa && word.fa)
  ui.progress.textContent = 'کارت ' + fmt(cardIndex + 1) + ' از ' + fmt(unit.words.length)
  ui.card.classList.toggle('is-flipped', flipped)
  ui.card.setAttribute('aria-pressed', String(flipped))
  ui.card.setAttribute('aria-label', 'واژهٔ ' + word.word + '؛ برای دیدن معنی بزن')
}

function showStage() {
  finished = false
  ui.done.classList.add('is-hidden')
  clearConfetti()
}

// Jump back to an unflipped card without animating, so the next word never
// flashes its back face while the old flip transition plays out.
function snapToFront() {
  ui.card.classList.add('no-flip-transition')
  flipped = false
  ui.card.classList.remove('is-flipped')
  ui.card.setAttribute('aria-pressed', 'false')
  void ui.card.offsetWidth
  ui.card.classList.remove('no-flip-transition')
}

function clearConfetti() {
  confettiTimers.forEach(clearTimeout)
  confettiTimers = []
  ui.confetti.replaceChildren()
}

function celebrate() {
  clearConfetti()
  if (globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const colors = ['var(--a)', 'var(--b)', '#f5576c', '#f093fb', '#4facfe', '#ffd89b']
  for (let i = 0; i < 50; i++) {
    confettiTimers.push(setTimeout(() => {
      const piece = doc.createElement('span')
      piece.style.left = Math.random() * 100 + '%'
      piece.style.background = colors[Math.floor(Math.random() * colors.length)]
      piece.style.animationDelay = Math.random() * 0.8 + 's'
      piece.style.animationDuration = 2 + Math.random() + 's'
      ui.confetti.appendChild(piece)
    }, i * 40))
  }
  confettiTimers.push(setTimeout(clearConfetti, 4200))
}

function selectUnit(index) {
  unitIndex = index
  cardIndex = 0
  snapToFront()
  showStage()
  syncUnitButtons()
  render()
}

function flip() {
  flipped = !flipped
  ui.card.classList.toggle('is-flipped', flipped)
  ui.card.setAttribute('aria-pressed', String(flipped))
}

function finish() {
  finished = true
  ui.done.classList.remove('is-hidden')
  ui.progress.textContent = 'پایان واحد'
  celebrate()
}

function advance() {
  if (finished) return
  if (!flipped) {
    flip()
    return
  }
  const unit = units[unitIndex]
  if (cardIndex < unit.words.length - 1) {
    cardIndex += 1
    snapToFront()
    render()
  } else {
    finish()
  }
}

function goPrev() {
  if (finished) {
    showStage()
  }
  if (cardIndex > 0) {
    cardIndex -= 1
    snapToFront()
    render()
  }
}

function restart() {
  cardIndex = 0
  snapToFront()
  showStage()
  render()
}

units.forEach((unit, index) => {
  const button = doc.createElement('button')
  button.type = 'button'
  button.className = 'unit-btn'
  button.textContent = fmt(index + 1)
  button.title = unit.title.fa
  button.setAttribute('aria-label', 'واحد ' + fmt(index + 1) + ': ' + unit.title.fa)
  button.addEventListener('click', () => selectUnit(index))
  ui.units.appendChild(button)
})

ui.card.addEventListener('click', advance)
ui.next.addEventListener('click', advance)
ui.prev.addEventListener('click', goPrev)
ui.restart.addEventListener('click', restart)
ui.toggle.addEventListener('change', () => {
  showFa = !!ui.toggle.checked
  const word = units[unitIndex].words[cardIndex]
  ui.fa.hidden = !(showFa && word.fa)
})

document.addEventListener('keydown', (event) => {
  if (finished && event.key !== 'ArrowLeft') return
  const target = event.target
  if (event.code === 'Space' || event.key === 'ArrowRight') {
    if (event.code === 'Space' && target && target.tagName === 'BUTTON') return
    event.preventDefault()
    advance()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    goPrev()
  }
})

selectUnit(0)
