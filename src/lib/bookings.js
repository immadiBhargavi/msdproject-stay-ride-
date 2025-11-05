// Simple localStorage-backed booking service
const KEY = 'hb_bookings'

function readAll(){
  try{
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  }catch{
    return []
  }
}

export function getBookings(){
  return readAll()
}

export function getBookingsByUser(userId){
  return readAll().filter(b => b.userId === userId)
}

export async function addBooking(booking){
  const all = readAll()
  const id = Date.now() + Math.floor(Math.random()*1000)
  const record = { id, paid: booking.paid || false, ...booking }
  all.unshift(record)
  localStorage.setItem(KEY, JSON.stringify(all))
  try{
    // lazy notify user via stub
    const { sendEmailStub, sendSmsStub } = await import('./notifications')
    if(record.userEmail) sendEmailStub(record.userEmail, 'Booking confirmed', `Your booking for ${record.hotelName} is confirmed.`)
    if(record.userPhone) sendSmsStub(record.userPhone, `Booking confirmed: ${record.hotelName}`)
  }catch(e){
    // ignore; dynamic import may fail in some bundlers
    console.warn('notify failed', e)
  }
  return record
}

export function removeBooking(id){
  const all = readAll().filter(b => b.id !== id)
  localStorage.setItem(KEY, JSON.stringify(all))
}

export default { getBookings, getBookingsByUser, addBooking, removeBooking }
