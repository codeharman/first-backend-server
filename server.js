import http from 'node:http'
import { data } from './data/data.js'
import { jsonFormat } from './utils/jsonFormat.js'
import { parse } from './utils/parse.js'


const PORT = 8000

const server = http.createServer(async (req, res) => {

  const destination = await data()

  if(req.url === '/api' && req.method === 'GET'){
    jsonFormat(res, 200, destination)

  } else if(req.url.startsWith('/api/continent') && req.method === 'GET'){
    const value = req.url.split('/').pop()

    const data = parse(destination, 'continent', value)
    jsonFormat(res, 200, data)

  } else if(req.url.startsWith('/api/country') && req.method === 'GET'){
    const value = req.url.split('/').pop()

    const data = parse(destination, 'country', value)
    jsonFormat(res, 200, data)

  } else {
    res.statusCode = 404
    res.setHeader('Content-Type', 'application/json')
    res.end('its not working sorry....')
  }
})

server.listen(PORT)