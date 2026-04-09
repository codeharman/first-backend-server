export function jsonFormat(res, status, value){
  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(value))
}