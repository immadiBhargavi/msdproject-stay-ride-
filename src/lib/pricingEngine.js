// Dynamic pricing engine with surge pricing

export function calculateRidePrice({
  vehicleType,
  distance, // in km
  duration, // in minutes
  time = new Date(),
  weather = 'clear',
  demand = 'normal'
}) {
  const vehicle = vehicleType
  
  // Base calculation
  let basePrice = vehicle.basePrice
  let distancePrice = distance * vehicle.perKm
  let timePrice = duration * vehicle.perMin
  
  let subtotal = basePrice + distancePrice + timePrice
  
  // Surge pricing based on demand
  let surgeMultiplier = 1.0
  if (demand === 'high') surgeMultiplier = 1.5
  else if (demand === 'very_high') surgeMultiplier = 2.0
  else if (demand === 'extreme') surgeMultiplier = 2.5
  
  // Time-based pricing
  const hour = time.getHours()
  if (hour >= 23 || hour < 6) {
    surgeMultiplier *= 1.2 // Night charges
  } else if (hour >= 8 && hour <= 10 || hour >= 17 && hour <= 20) {
    surgeMultiplier *= 1.3 // Peak hours
  }
  
  // Weather-based pricing
  if (weather === 'rain') surgeMultiplier *= 1.2
  else if (weather === 'storm') surgeMultiplier *= 1.5
  
  // Apply surge
  const surgeAmount = subtotal * (surgeMultiplier - 1)
  const totalBeforeTax = subtotal + surgeAmount
  
  // Taxes and fees
  const gst = totalBeforeTax * 0.05 // 5% GST
  const platformFee = 10
  
  const total = Math.round(totalBeforeTax + gst + platformFee)
  
  return {
    basePrice,
    distancePrice: Math.round(distancePrice),
    timePrice: Math.round(timePrice),
    subtotal: Math.round(subtotal),
    surgeMultiplier: parseFloat(surgeMultiplier.toFixed(2)),
    surgeAmount: Math.round(surgeAmount),
    gst: Math.round(gst),
    platformFee,
    total,
    breakdown: {
      base: basePrice,
      distance: Math.round(distancePrice),
      time: Math.round(timePrice),
      surge: Math.round(surgeAmount),
      tax: Math.round(gst),
      fee: platformFee
    }
  }
}

export function applyPromoCode(price, promoCode) {
  if (!promoCode) return { finalPrice: price, discount: 0 }
  
  if (price < promoCode.minAmount) {
    return { finalPrice: price, discount: 0, error: `Minimum amount ₹${promoCode.minAmount} required` }
  }
  
  let discount = 0
  if (promoCode.type === 'flat') {
    discount = promoCode.discount
  } else if (promoCode.type === 'percentage') {
    discount = Math.round((price * promoCode.discount) / 100)
    if (promoCode.maxDiscount) {
      discount = Math.min(discount, promoCode.maxDiscount)
    }
  }
  
  const finalPrice = Math.max(0, price - discount)
  
  return { finalPrice, discount }
}

export function calculateSplitPayment(totalAmount, numberOfPeople) {
  const perPerson = Math.ceil(totalAmount / numberOfPeople)
  const splits = Array(numberOfPeople).fill(perPerson)
  
  // Adjust last person's amount if there's a difference
  const total = perPerson * numberOfPeople
  if (total > totalAmount) {
    splits[splits.length - 1] -= (total - totalAmount)
  }
  
  return splits
}

export function estimateETA(distance, trafficCondition = 'normal') {
  // Average speed based on traffic
  let avgSpeed = 30 // km/h
  if (trafficCondition === 'light') avgSpeed = 40
  else if (trafficCondition === 'heavy') avgSpeed = 20
  else if (trafficCondition === 'jam') avgSpeed = 10
  
  const timeInHours = distance / avgSpeed
  const timeInMinutes = Math.ceil(timeInHours * 60)
  
  return timeInMinutes
}

export function calculateCarbonFootprint(distance, vehicleType) {
  // CO2 emissions in kg per km
  const emissionFactors = {
    economy: 0.12,
    premium: 0.15,
    suv: 0.20,
    luxury: 0.25,
    bike: 0.08,
    auto: 0.10,
    green: 0.0, // Electric
    pet: 0.12,
    women: 0.12,
    accessible: 0.18
  }
  
  const factor = emissionFactors[vehicleType] || 0.12
  const emissions = distance * factor
  
  return {
    co2Kg: parseFloat(emissions.toFixed(2)),
    treesNeeded: Math.ceil(emissions / 21), // 1 tree absorbs ~21kg CO2/year
    isGreen: vehicleType === 'green'
  }
}

export function getDemandLevel(hour, dayOfWeek, location) {
  // Simulate demand based on time and location
  let demand = 'normal'
  
  // Peak hours
  if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 20)) {
    demand = 'high'
  }
  
  // Weekend nights
  if ((dayOfWeek === 5 || dayOfWeek === 6) && hour >= 20) {
    demand = 'very_high'
  }
  
  // Early morning
  if (hour >= 0 && hour < 6) {
    demand = 'low'
  }
  
  return demand
}
