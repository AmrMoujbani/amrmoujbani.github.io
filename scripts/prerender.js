import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const root = process.cwd()
const server = await createServer({
  configFile: resolve(root, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(createElement(App))
  const indexPath = resolve(root, 'dist/index.html')
  const html = await readFile(indexPath, 'utf8')
  const emptyRoot = '<div id="root"></div>'

  if (!html.includes(emptyRoot)) {
    throw new Error('Could not find the empty app root in dist/index.html')
  }

  await writeFile(indexPath, html.replace(emptyRoot, `<div id="root">${markup}</div>`))
} finally {
  await server.close()
}
