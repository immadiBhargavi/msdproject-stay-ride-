import React, { useState } from 'react'
import { Box, Container, Grid, Card, CardMedia, CardContent, Typography, Button, TextField, MenuItem } from '@mui/material'
import CARS from '../lib/sampleCars'
import { findCoupon, applyCoupon } from '../lib/coupons'
import { useAuth } from '../contexts/AuthContext'
import { addCarBooking } from '../lib/carBookings'
import { useNavigate } from 'react-router-dom'

export default function CarRental(){
  const [selected, setSelected] = useState(null)
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [seatsFilter, setSeatsFilter] = useState('')
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('pay_at_pickup')
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleBook = async () => {
    if(!user){ navigate('/login'); return }
    if(!selected || !fromDate || !toDate){ alert('Select car and dates'); return }
    const days = Math.max(1, Math.ceil((new Date(toDate) - new Date(fromDate)) / (1000*60*60*24)))
    const baseTotal = days * selected.pricePerDay
    const applied = appliedCoupon || null
    const { finalPrice, discount } = applied ? applyCoupon(baseTotal, applied) : { finalPrice: baseTotal, discount: 0 }
    const rec = { carId: selected.id, carName: selected.name, city: selected.city, fromDate, toDate, days, total: finalPrice, baseTotal, discount, coupon: applied ? applied.code : null, userId: user.id, userEmail: user.email, userPhone: user.phone || '', createdAt: new Date().toISOString() }
    if(paymentMethod === 'online'){
      const ok = window.confirm('Simulate online payment for car booking?')
      if(!ok) return alert('Payment cancelled')
      rec.paid = true
    } else rec.paid = false
    await addCarBooking(rec)
    navigate('/my-bookings')
  }

  const filteredCars = CARS.filter(c => {
    if(cityFilter && c.city.toLowerCase() !== cityFilter.toLowerCase()) return false
    if(seatsFilter && Number(seatsFilter) && c.seats < Number(seatsFilter)) return false
    return true
  })

  const handleApplyCoupon = () => {
    const found = findCoupon(coupon)
    if(!found) return alert('Invalid coupon')
    setAppliedCoupon(found)
    alert(`Coupon applied: ${found.code}`)
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Car rentals</Typography>
          <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField placeholder="City" value={cityFilter} onChange={e=>setCityFilter(e.target.value)} />
            <TextField placeholder="Min seats" value={seatsFilter} onChange={e=>setSeatsFilter(e.target.value)} />
          </Box>
          <Grid container spacing={2}>
            {filteredCars.map(car => (
              <Grid item xs={12} sm={6} key={car.id}>
                <Card sx={{ display: 'flex', cursor: 'pointer' }} onClick={() => setSelected(car)}>
                  <CardMedia component="img" image={car.img} alt={car.name} sx={{ width: 140, objectFit: 'cover' }} />
                  <CardContent>
                    <Typography variant="h6">{car.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{car.company} • {car.seats} seats</Typography>
                    <Typography variant="subtitle1" sx={{ mt: 1 }}>₹{car.pricePerDay}/day</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2 }}>
            <Typography variant="h6">Booking details</Typography>
            {!selected ? <Typography color="text.secondary" sx={{ mt:2 }}>Select a car to proceed</Typography> : (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1">{selected.name}</Typography>
                <TextField fullWidth type="date" sx={{ mt:2 }} value={fromDate} onChange={e=>setFromDate(e.target.value)} InputLabelProps={{shrink:true}} />
                <TextField fullWidth type="date" sx={{ mt:2 }} value={toDate} onChange={e=>setToDate(e.target.value)} InputLabelProps={{shrink:true}} />
                <TextField select fullWidth label="Payment" value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)} sx={{ mt:2, mb: 1 }}>
                  <MenuItem value="pay_at_pickup">Pay at pickup</MenuItem>
                  <MenuItem value="online">Pay online (simulate)</MenuItem>
                </TextField>
                <Button fullWidth variant="contained" sx={{ mt:2 }} onClick={handleBook}>Book Car</Button>
              </Box>
            )}
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}
