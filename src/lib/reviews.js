const KEY = 'hb_reviews'

function readAll(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '[]') }catch{ return [] }
}

export function getReviewsByHotel(hotelId){
  return readAll().filter(r => r.hotelId === hotelId)
}

export function addReview({ hotelId, userId, userEmail, rating, text }){
  const all = readAll()
  const id = Date.now() + Math.floor(Math.random()*1000)
  const rec = { id, hotelId, userId, userEmail, rating, text, createdAt: new Date().toISOString() }
  all.unshift(rec)
  localStorage.setItem(KEY, JSON.stringify(all))
  return rec
}

export function getAverageRating(hotelId){
  const r = getReviewsByHotel(hotelId)
  if(r.length === 0) return 0
  return Math.round((r.reduce((s,x)=>s+x.rating,0)/r.length)*10)/10
}

export default { getReviewsByHotel, addReview, getAverageRating }
