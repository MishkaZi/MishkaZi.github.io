/**
 * Server entry used only at build time by scripts/prerender.mjs.
 * Renders <App /> to a static HTML string so crawlers (and anything without JS)
 * see the real page - headings, copy, and links - instead of an empty #root.
 * The client then hydrates that markup in main.tsx.
 */
import { renderToString } from 'react-dom/server'
import App from './App'

export function render(): string {
  return renderToString(<App />)
}
