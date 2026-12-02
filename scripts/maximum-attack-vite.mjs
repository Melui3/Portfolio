import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const folder = fileURLToPath(new URL('../maximum-attack/', import.meta.url))
const prototypeFiles = ['shell.html', 'portfolio.css', 'content.js', 'island.js', 'sunstrider.js', 'f1.js', 'prospect.js', 'portfolio.js']
const markers = /@@([a-z0-9.-]+)@@/g

export default function maximumAttack() {
  const virtual = 'virtual:maximum-attack'
  return {
    name: 'maximum-attack',
    resolveId(id) { return id === virtual ? '\0' + virtual : null },
    load(id) {
      if (id !== '\0' + virtual) return null
      const input = Object.fromEntries(prototypeFiles.map(name => {
        const path = resolve(folder, name)
        this.addWatchFile(path)
        return [name, readFileSync(path, 'utf8')]
      }))
      const assets = [...new Set(Object.values(input).flatMap(source => [...source.matchAll(markers)].map(([, file]) => file)))]
      assets.forEach(file => this.addWatchFile(resolve(folder, 'assets', file)))
      const imports = assets.map((file, i) => `import asset${i} from ${JSON.stringify('/maximum-attack/assets/' + file + '?url')}`)
      const table = assets.map((file, i) => `${JSON.stringify(file)}: asset${i}`).join(', ')
      const shell = input['shell.html'].split('<body>')[1].split('<script>')[0]
        .replace('<main id="contenu" tabindex="-1"></main>', '<main id="contenu" tabindex="-1"><div data-catalogue></div><div data-rubrics></div></main>')
      const text = value => JSON.stringify(value)
      const content = input['content.js'].trim().replace(/^export const content = /, '').replace(/;$/, '')
      const widgets = ['island.js', 'sunstrider.js', 'f1.js', 'prospect.js'].map(name =>
        input[name].replace(markers, (_, file) => '\${assetUrls[' + text(file) + ']}'))
      return [
        ...imports,
        `const assetUrls = {${table}};`,
        'const replaceAssets = value => value.replace(/@@([a-z0-9.-]+)@@/g, (_, file) => assetUrls[file]);',
        `export const shell = replaceAssets(${text(shell)});`,
        `export const styles = replaceAssets(${text(input['portfolio.css'])});`,
        `const content = JSON.parse(${text(content)}, (_, value) => typeof value === 'string' ? replaceAssets(value) : value);`,
        ...widgets,
        input['portfolio.js'],
        'export {mountPortfolio};',
      ].join('\n')
    },
  }
}
