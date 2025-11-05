import React, { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Box, Typography, Grid, CardMedia, Card, CardContent, Button, Chip, TextField, MenuItem } from '@mui/material'
import SAMPLE from '../lib/sampleHotels'
import { LocationOn, Pool, Wifi, Restaurant, Spa, LocalParking, Person } from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { addBooking } from '../lib/bookings'
import { findCoupon, applyCoupon } from '../lib/coupons'
import { addReview, getReviewsByHotel, getAverageRating } from '../lib/reviews'
import { recommend } from '../lib/recommender'


export default function HotelDetails(){
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const hotel = useMemo(() => SAMPLE.find(h => h.id === id) || SAMPLE[0], [id])

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [roomType, setRoomType] = useState(hotel.roomTypes ? Object.keys(hotel.roomTypes)[0] : '')
  const [paymentMethod, setPaymentMethod] = useState('pay_at_hotel')

  const handleBook = () => {
    if(!user){
      navigate('/login')
      return
    }
    if(!checkIn || !checkOut){
      alert('Please select check-in and check-out dates')
      return
    }
    const basePrice = hotel.price
    const applied = appliedCoupon || null
    const { finalPrice, discount } = applied ? applyCoupon(basePrice, applied) : { finalPrice: basePrice, discount: 0 }

    const booking = {
      hotelId: hotel.id,
      hotelName: hotel.name,
      city: hotel.city,
      price: finalPrice,
      basePrice,
      discount,
      coupon: applied ? applied.code : null,
      roomType,
      checkIn,
      checkOut,
      adults,
      children,
      userId: user.id,
      userEmail: user.email,
      userPhone: user.phone || '',
      createdAt: new Date().toISOString()
    }

    async function doBooking(){
      if(paymentMethod === 'online'){
        const ok = window.confirm('Simulate online payment success? Click OK to proceed as paid')
        if(!ok) return alert('Payment cancelled')
        booking.paid = true
      } else {
        booking.paid = false
      }
      await addBooking(booking)
      navigate('/my-bookings')
    }
    doBooking()
  }

  const handleApplyCoupon = () => {
    const found = findCoupon(coupon)
    if(!found) return alert('Invalid coupon')
    setAppliedCoupon(found)
    alert(`Coupon applied: ${found.code}`)
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Card>
            <CardMedia component="img" height="400" image={hotel.image} alt={hotel.name} />
            <CardContent>
              <Typography variant="h4" gutterBottom>{hotel.name}</Typography>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 2 }}>
                <LocationOn color="action" />
                <Typography color="text.secondary">{hotel.city}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                {hotel.amenities.map(a => (
                  <Chip key={a} label={a} icon={
                    a === 'pool' ? <Pool /> : a === 'wifi' ? <Wifi /> : a === 'spa' ? <Spa /> : a === 'restaurant' ? <Restaurant /> : <LocalParking />
                  } />
                ))}
              </Box>
              <Typography variant="body1" sx={{ mb: 1 }}>A wonderful place to stay with excellent service and facilities.</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Book this property</Typography>
            <Typography variant="h5" color="primary" sx={{ mb: 2 }}>₹{hotel.price} <Typography component="span" variant="body2" color="text.secondary">/night</Typography></Typography>

            <TextField fullWidth type="date" label="Check-in" value={checkIn} onChange={(e)=>setCheckIn(e.target.value)} InputLabelProps={{shrink:true}} sx={{ mb: 2 }} />
            <TextField fullWidth type="date" label="Check-out" value={checkOut} onChange={(e)=>setCheckOut(e.target.value)} InputLabelProps={{shrink:true}} sx={{ mb: 2 }} />

            <TextField fullWidth placeholder="Coupon code" value={coupon} onChange={(e)=>setCoupon(e.target.value)} sx={{ mb: 1 }} />
            <Button size="small" onClick={handleApplyCoupon} sx={{ mb: 2 }}>Apply Coupon</Button>

            <TextField select fullWidth label="Adults" value={adults} onChange={(e)=>setAdults(Number(e.target.value))} sx={{ mb: 2 }}>
              {[1,2,3,4,5,6,7,8,9].map(n=> <MenuItem key={n} value={n}>{n} adults</MenuItem>)}
            </TextField>

            <TextField select fullWidth label="Children" value={children} onChange={(e)=>setChildren(Number(e.target.value))} sx={{ mb: 2 }}>
              {[0,1,2,3,4].map(n=> <MenuItem key={n} value={n}>{n} children</MenuItem>)}
            </TextField>

            {hotel.roomTypes && (
              <TextField select fullWidth label="Room type" value={roomType} onChange={(e)=>setRoomType(e.target.value)} sx={{ mb: 2 }}>
                {Object.entries(hotel.roomTypes).map(([key, info]) => (
                  <MenuItem key={key} value={key}>{info.name} — ₹{info.pricePerNight}/night</MenuItem>
                ))}
              </TextField>
            )}

            <TextField select fullWidth label="Payment" value={paymentMethod} onChange={(e)=>setPaymentMethod(e.target.value)} sx={{ mb: 2 }}>
              <MenuItem value="pay_at_hotel">Pay at hotel</MenuItem>
              <MenuItem value="online">Pay online (simulate)</MenuItem>
            </TextField>

            <Button fullWidth variant="contained" color="primary" startIcon={<Person />} onClick={handleBook}>Reserve</Button>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
