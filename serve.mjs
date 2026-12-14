// 本地预览服务器：HTML 禁止缓存，静态资源长缓存
import http from 'http'
import { readFile } from 'fs/promises'
import { extname, join, normalize } from 'path'

const root = 'dist'
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    if (p.endsWith('/')) p += 'index.html'
    const file = join(root, normalize(p).replace(/^([.][.][\/\\])+/, ''))
    const data = await readFile(file)
    const ext = extname(file).toLowerCase()
    res.writeHead(200, {
      'Content-Type': types[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' || ext === '.json' ? 'no-cache' : 'public, max-age=31536000, immutable',
    })
    res.end(data)
  } catch {
    // HashRouter：任意路径回退到 index.html
    try {
      const data = await readFile(join(root, 'index.html'))
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
      res.end(data)
    } catch {
      res.writeHead(500)
      res.end('server error')
    }
  }
}).listen(5173, '0.0.0.0', () => console.log('preview on http://localhost:5173'))
