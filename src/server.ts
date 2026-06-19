import { createServer } from 'node:http'
import { loadConfig } from './config.js'
import { getConfiguredPrinter } from './printers.js'

const config = loadConfig()

const server = createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' })
    response.end(JSON.stringify({
      ok: true,
      service: 'waro-print-agent',
      printer: getConfiguredPrinter(),
    }))
    return
  }

  response.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify({
    ok: false,
    error: 'not_found',
  }))
})

server.listen(config.port, config.host, () => {
  console.log(`WARO Print Agent listening on http://${config.host}:${config.port}`)
})
