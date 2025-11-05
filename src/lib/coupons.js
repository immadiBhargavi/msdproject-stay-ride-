const COUPONS = [
  { code: 'WELCOME10', type: 'percent', amount: 10, description: '10% off for new users' },
  { code: 'FLAT50', type: 'flat', amount: 50, description: '₹50 off on bookings above ₹300' },
  { code: 'CAR5', type: 'percent', amount: 5, description: '5% off on car rentals' }
]

export function findCoupon(code){
  if(!code) return null
  return COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase()) || null
}

export function applyCoupon(price, coupon){
  if(!coupon) return { price, discount: 0, finalPrice: price }
  let discount = 0
  if(coupon.type === 'percent') discount = Math.round(price * (coupon.amount/100))
  else if(coupon.type === 'flat') discount = coupon.amount
  const finalPrice = Math.max(0, price - discount)
  return { price, discount, finalPrice }
}

export default { findCoupon, applyCoupon }
