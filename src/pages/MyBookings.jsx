import React, { useEffect, useState } from 'react'
import { Box, Typography, Card, CardContent, Grid, Button } from '@mui/material'
import { useAuth } from '../contexts/AuthContext'
import { getBookingsByUser, removeBooking } from '../lib/bookings'
import { getCarBookingsByUser, removeCarBooking } from '../lib/carBookings'

export default function MyBookings(){
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [carBookings, setCarBookings] = useState([])
  const [calendarMonth, setCalendarMonth] = useState(() => new Date())

  useEffect(() => {
    if(user){
      setBookings(getBookingsByUser(user.id))
      setCarBookings(getCarBookingsByUser(user.id))
    }
  }, [user])

  const handleCancel = (id) => {
    if(!confirm('Cancel this booking?')) return
    removeBooking(id)
    setBookings(getBookingsByUser(user.id))
  }

  const handleCancelCar = (id) => {
    if(!confirm('Cancel this car booking?')) return
    removeCarBooking(id)
    setCarBookings(getCarBookingsByUser(user.id))
  }

  if(!user) return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Typography variant="h6">Please sign in to see your bookings.</Typography>
    </Box>
  )

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>My Bookings</Typography>
      {bookings.length === 0 ? (
        <Typography color="text.secondary">You have no hotel bookings yet.</Typography>
      ) : (
        <Grid container spacing={2}>
          {bookings.map(b => (
            <Grid item xs={12} key={b.id}>
              <Card>
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Typography variant="h6">{b.hotelName} — {b.city}</Typography>
                    <Typography variant="body2" color="text.secondary">{b.checkIn} → {b.checkOut} • {b.adults} adults, {b.children} children</Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}><strong>₹{b.price}</strong></Typography>
                  </div>
                  <div>
                    <Button variant="outlined" color="error" onClick={() => handleCancel(b.id)}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" gutterBottom>Car bookings</Typography>
        {carBookings.length === 0 ? (
          <Typography color="text.secondary">You have no car bookings yet.</Typography>
        ) : (
          <Grid container spacing={2}>
            {carBookings.map(cb => (
              <Grid item xs={12} key={cb.id}>
                <Card>
                  <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <Typography variant="h6">{cb.carName} — {cb.city}</Typography>
                      <Typography variant="body2" color="text.secondary">{cb.fromDate} → {cb.toDate} • {cb.days} days</Typography>
                      <Typography variant="body1" sx={{ mt: 1 }}><strong>₹{cb.total}</strong></Typography>
                    </div>
                    <div>
                      <Button variant="outlined" color="error" onClick={() => handleCancelCar(cb.id)}>Cancel</Button>
                    </div>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Calendar view */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" gutterBottom>Booking calendar</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Button onClick={() => setCalendarMonth(mo => new Date(mo.getFullYear(), mo.getMonth()-1, 1))}>Previous</Button>
          <Typography variant="h6">{calendarMonth.toLocaleString(undefined, { month: 'long', year: 'numeric' })}</Typography>
          <Button onClick={() => setCalendarMonth(mo => new Date(mo.getFullYear(), mo.getMonth()+1, 1))}>Next</Button>
        </Box>
        <CalendarGrid month={calendarMonth} bookings={bookings} carBookings={carBookings} />
      </Box>
    </Box>
  )
}

function CalendarGrid({ month, bookings = [], carBookings = [] }){
  const year = month.getFullYear()
  const m = month.getMonth()
  const first = new Date(year, m, 1)
  const last = new Date(year, m+1, 0)
  const daysInMonth = last.getDate()

  // map dates to bookings
  const mapByDate = {}
  bookings.forEach(b => { const d = b.checkIn; if(!d) return; const key = d; (mapByDate[key] = mapByDate[key] || []).push({ type: 'hotel', item: b }) })
  carBookings.forEach(c => { const d = c.fromDate; if(!d) return; const key = d; (mapByDate[key] = mapByDate[key] || []).push({ type: 'car', item: c }) })

  const weeks = []
  let week = []
  for(let i=0;i<first.getDay();i++) week.push(null)
  for(let day=1; day<=daysInMonth; day++){
    week.push(new Date(year, m, day))
    if(week.length === 7){ weeks.push(week); week = [] }
  }
  if(week.length) while(week.length<7) week.push(null); weeks.push(week)

  return (
    <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1, overflow: 'hidden' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', bgcolor: 'background.paper', px: 1, py: 1 }}>
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=> <Box key={d} sx={{ textAlign: 'center', fontWeight: 'bold' }}>{d}</Box>)}
      </Box>
      {weeks.map((wk, i) => (
        <Box key={i} sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
          {wk.map((d, idx) => (
            <Box key={idx} sx={{ minHeight: 80, borderTop: 1, borderColor: 'divider', p: 1 }}>
              {d ? (
                <>
                  <Typography variant="caption">{d.getDate()}</Typography>
                  <Box>
                    {(mapByDate[d.toISOString().slice(0,10)] || []).map((entry, k) => (
                      <Box key={k} sx={{ bgcolor: entry.type === 'hotel' ? 'primary.light' : 'secondary.light', color: 'primary.contrastText', p: 0.5, mt: 0.5, borderRadius: 0.5, fontSize: 12 }}>
                        {entry.type === 'hotel' ? entry.item.hotelName : entry.item.carName}
                      </Box>
                    ))}
                  </Box>
                </>
              ) : null}
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  )
}
