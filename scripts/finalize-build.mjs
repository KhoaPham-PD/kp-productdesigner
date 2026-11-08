import { mkdir, readFile, writeFile } from 'node:fs/promises'

// Support /en on static hosts without requiring an SPA fallback.
await mkdir('dist/en', { recursive: true })
await writeFile('dist/en/index.html', await readFile('dist/index.html'))
