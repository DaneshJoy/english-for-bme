// Extract each unit's "New Vocabulary" table into the flashcard data file.
// The unit lessons are the single source of truth; this runs before dev/build.
import { readFileSync, writeFileSync } from 'node:fs'

const course = JSON.parse(readFileSync('course.json', 'utf8'))
const unitLessons = course.lessons.filter(
  (lesson) => lesson.format === 'markdown' && !lesson.id.startsWith('11-')
)
if (unitLessons.length !== 10) {
  throw new Error(`expected 10 unit lessons, found ${unitLessons.length}`)
}

function cleanCell(value) {
  return value.replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim()
}

function splitRow(line) {
  const cells = line.split('|').map((cell) => cell.trim())
  if (cells[0] === '') cells.shift()
  if (cells[cells.length - 1] === '') cells.pop()
  return cells
}

function extractVocab(markdown, file) {
  const start = markdown.indexOf('New Vocabulary')
  if (start < 0) throw new Error(`${file}: no "New Vocabulary" section`)
  const words = []
  let inTable = false
  for (const line of markdown.slice(start).split(/\r?\n/)) {
    const trimmed = line.trim()
    if (trimmed.startsWith('|')) {
      inTable = true
      const cells = splitRow(trimmed)
      if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue
      if (/^word\b/i.test(cleanCell(cells[0] || ''))) continue
      if (cells.length !== 4) {
        throw new Error(`${file}: expected 4 columns, got ${cells.length}: ${trimmed}`)
      }
      const [word, form, definition, fa] = cells.map(cleanCell)
      if (!word || !definition) throw new Error(`${file}: empty word/definition row: ${trimmed}`)
      words.push({ word, form, definition, fa })
      continue
    }
    if (inTable && trimmed !== '') break
  }
  if (words.length === 0) throw new Error(`${file}: no vocabulary rows`)
  return words
}

const units = unitLessons.map((lesson) => {
  const markdown = readFileSync(`docs/${lesson.file}`, 'utf8')
  const words = extractVocab(markdown, lesson.file)
  return { id: lesson.id, title: lesson.title, words }
})

const total = units.reduce((sum, unit) => sum + unit.words.length, 0)
writeFileSync(
  'src/lessons/12-vocabulary-flashcards.data.json',
  JSON.stringify({ units }, null, 2) + '\n'
)
console.log(
  `vocab: ${units.length} units, ${total} words -> src/lessons/12-vocabulary-flashcards.data.json`
)
