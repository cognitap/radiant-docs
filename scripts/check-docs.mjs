// Enforces the documentation rules in AGENTS.md using docs-policy.json.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'

const { budget, budgets, banned, componentPages } = JSON.parse(
  readFileSync('docs-policy.json', 'utf8')
)
const glob = pattern =>
  new RegExp(
    `^${pattern
      .replaceAll('.', '\\.')
      .replaceAll('**', '.+')
      .replace(/(?<!\.)\*/g, '[^/]*')}$`
  )
const budgetFor = file =>
  Object.entries(budgets).find(([pattern]) => glob(pattern).test(file))?.[1] ?? budget
const words = text =>
  text
    .replace(/^```[\s\S]*?^```/gm, '')
    .replace(/^\s*\|.*$/gm, '')
    .split(/\s+/)
    .filter(word => /\p{L}/u.test(word)).length

const errors = []
const tracked = (...patterns) =>
  execFileSync('git', ['ls-files', '-co', '--exclude-standard', ...patterns], { encoding: 'utf8' })
    .split('\n')
    .filter(file => file && existsSync(file) && statSync(file).isFile())
const files = tracked('*.md', '*.mdx').filter(
  file => !file.startsWith('.github/') && !file.startsWith('public/')
)

for (const file of files) {
  const text = readFileSync(file, 'utf8')
  const count = words(text)
  const limit = budgetFor(file)
  if (banned.some(pattern => glob(pattern).test(file)))
    errors.push(`${file}: records of how work was done go in the pull request.`)
  if (count > limit) errors.push(`${file}: ${count} words, budget ${limit}.`)
}
for (const file of tracked()) {
  if (/\bDEV-\d+/.test(readFileSync(file, 'utf8'))) errors.push(`${file}: remove ticket IDs.`)
}
const templateProblem = text => {
  if (!/^---\n[\s\S]*?^description: \S/m.test(text)) return 'needs a frontmatter description'
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(match => match[1])
  const order = componentPages.headings.values()
  if (!headings.every(heading => order.some(expected => expected === heading)))
    return `headings must be ${componentPages.headings.join(', ')} in that order`
  const missing = componentPages.required.filter(heading => !headings.includes(heading))
  return missing.length ? `missing ${missing.map(heading => `## ${heading}`).join(', ')}` : ''
}
const { exempt } = componentPages
for (const file of files.filter(
  file => /^content\/docs\/[^/]+\.mdx$/.test(file) && !exempt.includes(file)
)) {
  const problem = templateProblem(readFileSync(file, 'utf8'))
  if (problem) errors.push(`${file}: ${problem}.`)
}
// preview:candidate stages an uncommitted copy that installs the tarball through file:.
for (const file of process.env.RADIANT_CANDIDATE
  ? []
  : ['package.json', 'pnpm-workspace.yaml', 'pnpm-lock.yaml']) {
  const text = readFileSync(file, 'utf8')
  if (
    /@cognitap\/radiant['"]?(?:\s*:\s*['"]?|@)(?:link|file):|(?:specifier|version): (?:link|file):/.test(
      text
    )
  )
    errors.push(`${file}: depends on a local Radiant build; pin the published version.`)
}

if (errors.length) {
  console.error(`Docs check failed (see AGENTS.md):\n${errors.join('\n')}`)
  process.exit(1)
}
