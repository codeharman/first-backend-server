export function parse(data, parseValue, value) {
  return data.filter(res => {
    return res[parseValue].toLowerCase() === value.toLowerCase()
  })
}