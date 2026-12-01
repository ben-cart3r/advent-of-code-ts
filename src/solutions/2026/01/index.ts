import { PuzzleSolution } from '../../../runner/solution'
import { EOL } from '../../../utils/parsers'

const countOccurences = (input: string) => {
  const lines = input.split(EOL)
  const counts: Array<{ key: string; count: number }> = []

  for (const line of lines) {
    const idx = counts.findIndex((value) => value.key === line)

    if (idx > -1) {
      counts[idx].count = counts[idx].count + 1
    } else {
      counts.push({ key: line, count: 1 })
    }
  }

  return counts
}

const part1: PuzzleSolution = (input) => {
  const counts = countOccurences(input)

  counts.sort((a, b) => (a.count > b.count ? -1 : 1))

  return (parseInt(counts[0].key, 10) * parseInt(counts[1].key, 10) * parseInt(counts[2].key, 10)).toString()
}

const part2: PuzzleSolution = (input) => {
  const counts = countOccurences(input)

  counts.sort((a, b) => (a.count > b.count ? 1 : -1))

  return (parseInt(counts[0].key, 10) * parseInt(counts[1].key, 10) * parseInt(counts[2].key, 10)).toString()
}

export { part1, part2 }
