const KEY = 'hb_favorites'

function read(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '[]') }catch{return []}
}

export function getFavorites(){
  return read()
}

export function toggleFavorite(id){
  const all = new Set(read())
  if(all.has(id)) all.delete(id)
  else all.add(id)
  const arr = Array.from(all)
  localStorage.setItem(KEY, JSON.stringify(arr))
  return arr
}

export default { getFavorites, toggleFavorite }
