import { spawn } from 'node:child_process'
import { preview } from 'vite'

const port = 4186
const url = `http://127.0.0.1:${port}/`
const identity = 'nateos-portfolio-recette-v06'

async function openBrowser() {
  console.log(`Portfolio en recette locale · ${url}`)
  if (process.argv.includes('--no-open')) return
  const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], {
    stdio: 'ignore', windowsHide: true,
  })
  browser.on('error', () => console.log(`Ouvre ${url} dans ton navigateur.`))
  browser.unref()
}

let existing = false
try {
  const response = await fetch(url + 'recette-locale.txt', {signal: AbortSignal.timeout(800)})
  existing = response.ok && (await response.text()).trim() === identity
} catch {
  // Le serveur peut être arrêté.
}
if (!existing) {
  await preview({
    mode: 'recette',
    build: {outDir: '.portfolio-preview'},
    preview: {
      host: '127.0.0.1', port, strictPort: true,
      headers: {'X-Robots-Tag': 'noindex, nofollow'},
    },
    plugins: [{
      name:'identifiant-recette-locale',
      configurePreviewServer(server) {
        server.middlewares.use('/recette-locale.txt', (_req, res) => {
          res.setHeader('Content-Type','text/plain; charset=utf-8')
          res.end(identity)
        })
      },
    }],
  })
}
await openBrowser()
