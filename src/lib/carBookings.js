const KEY = 'hb_car_bookings'

function readAll(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '[]') }catch{ return [] }
}

export function getCarBookingsByUser(userId){
  return readAll().filter(b => b.userId === userId)
}

export function getCarBookings(){
  return readAll()
}

export async function addCarBooking(booking){
  const all = readAll()
  const id = Date.now() + Math.floor(Math.random()*1000)
  const rec = { id, ...booking }
  all.unshift(rec)
  localStorage.setItem(KEY, JSON.stringify(all))
  try{
    const { sendEmailStub, sendSmsStub } = await import('./notifications')
    if(rec.userEmail) sendEmailStub(rec.userEmail, 'Car booking confirmed', `Your car booking for ${rec.carName} is confirmed.`)
    if(rec.userPhone) sendSmsStub(rec.userPhone, `Car booking confirmed: ${rec.carName}`)
  }catch(e){ console.warn('notify failed', e) }
  return rec
}

export function removeCarBooking(id){
  const all = readAll().filter(b => b.id !== id)
  localStorage.setItem(KEY, JSON.stringify(all))
}

export default { getCarBookingsByUser, addCarBooking, removeCarBooking }
