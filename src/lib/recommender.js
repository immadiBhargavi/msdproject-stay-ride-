import SAMPLE from './sampleHotels'

// Very small, local content-based recommender (no ML infra).
// Returns hotels that share city first, then amenities and similar price range.

export function recommend(hotelId, count = 4){
  const target = SAMPLE.find(h => h.id === hotelId)
  if(!target) return SAMPLE.slice(0, count)

  const scored = SAMPLE.map(h => {
    if(h.id === target.id) return { h, score: -1 }
    let score = 0
    if(h.city === target.city) score += 100
    // amenity overlap
    const common = (h.amenities || []).filter(a => (target.amenities||[]).includes(a)).length
    score += common * 10
    // price proximity
    const priceDiff = Math.abs(h.price - target.price)
    score += Math.max(0, 30 - priceDiff)
    // rating
    score += (h.rating || 0) * 2
    return { h, score }
  })
  scored.sort((a,b) => b.score - a.score)
  return scored.slice(0, count).map(s => s.h)
}

export default { recommend }
