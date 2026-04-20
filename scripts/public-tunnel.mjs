import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import localtunnel from 'localtunnel'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const outFile = path.join(root, 'tunnel-url.txt')

const port = Number(process.env.TUNNEL_PORT || process.env.VITE_PORT || 5173)

let tunnel
try {
  tunnel = await localtunnel({ port })
} catch (err) {
  fs.writeFileSync(path.join(root, 'tunnel-error.txt'), String(err?.stack || err), 'utf8')
  process.stderr.write(String(err?.stack || err))
  process.exit(1)
}

const line = `${tunnel.url}\n`
fs.writeFileSync(outFile, line, 'utf8')
process.stdout.write(`\nPUBLIC_URL=${tunnel.url}\n\n`)

tunnel.on('close', () => {
  process.exit(0)
})

tunnel.on('error', (err) => {
  fs.writeFileSync(path.join(root, 'tunnel-error.txt'), String(err?.stack || err), 'utf8')
  console.error(err)
  process.exit(1)
})
