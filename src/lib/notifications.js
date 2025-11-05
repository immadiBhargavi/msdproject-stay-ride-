const KEY = 'hb_notifications'

function readAll(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '[]') }catch{ return [] }
}

function writeAll(arr){
  localStorage.setItem(KEY, JSON.stringify(arr))
}

export function enqueueNotification(n){
  const all = readAll()
  all.unshift({ id: Date.now()+Math.floor(Math.random()*1000), ...n, createdAt: new Date().toISOString() })
  writeAll(all)
  return all[0]
}

export function getNotifications(){
  return readAll()
}

export function sendEmailStub(to, subject, body){
  // In a real system, you'd call a backend or 3rd-party API (SendGrid, SES)
  const note = enqueueNotification({ type: 'email', to, subject, body, sent: true })
  console.log('[EmailStub] Sent', to, subject)
  return note
}

export function sendSmsStub(to, text){
  const note = enqueueNotification({ type: 'sms', to, text, sent: true })
  console.log('[SmsStub] Sent', to, text)
  return note
}

export default { enqueueNotification, getNotifications, sendEmailStub, sendSmsStub }
