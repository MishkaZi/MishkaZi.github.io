/**
 * Post-build step: inject the prerendered app HTML into dist/index.html.
 *
 * Runs after both Vite builds. The SSR bundle (dist-ssr/) is produced by the
 * same production pipeline as the client bundle, so CSS-module class names in
 * the prerendered markup match the emitted stylesheet exactly - React hydrates
 * it without a mismatch.
 */
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const ssrEntry = resolve(root, 'dist-ssr/entry-server.js')
const htmlPath = resolve(root, 'dist/index.html')
const PLACEHOLDER = '<div id="root"></div>'

const { render } = await import(pathToFileURL(ssrEntry).href)
const appHtml = render()

if (!appHtml || appHtml.length < 500) {
  throw new Error(`Prerender produced suspiciously little HTML (${appHtml.length} chars)`)
}

const template = await readFile(htmlPath, 'utf8')
if (!template.includes(PLACEHOLDER)) {
  throw new Error(`Could not find ${PLACEHOLDER} in dist/index.html`)
}

await writeFile(htmlPath, template.replace(PLACEHOLDER, `<div id="root">${appHtml}</div>`))
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })

console.log(`prerender: injected ${appHtml.length} chars of static HTML into dist/index.html`)
