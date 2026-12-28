import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Generate the complete landing page at build time. The deployed files are static.
export default function prerender() {
  return {
    name: 'prerender-landing-page',
    apply: 'build',
    async transformIndexHtml(html, { bundle }) {
      const vite = await createServer({
        configFile: false,
        esbuild: { jsx: 'automatic', jsxDev: false },
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      })

      try {
        const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
        const markup = renderToString(createElement(App))
        const stylesheet = html.match(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/)
        const css = stylesheet && bundle[stylesheet[1]]?.source
        if (!css || !html.includes('<div id="root"></div>')) {
          throw new Error('Could not find the landing page stylesheet or React root')
        }
        return html
          .replace(stylesheet[0], () => `<style>${css}</style>`)
          .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
      } finally {
        await vite.close()
      }
    },
  }
}
