import React, { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box, Typography, Grid, CardMedia, Card, CardContent, Button, Chip,
  TextField, MenuItem, Container, Paper, Rating, Divider, Avatar,
  ImageList, ImageListItem, Dialog
} from '@mui/material'
import SAMPLE from '../lib/sampleHotels'
import {
  LocationOn, Pool, Wifi, Restaurant, Spa, LocalParking, Person,
  Star, CheckCircle, Close
} from '@mui/icons-material'
import { useAuth } from '../contexts/AuthContext'
import { addBooking } from '../lib/bookings'
import { findCoupon, applyCoupon } from '../lib/coupons'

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
  const [selectedImage, setSelectedImage] = useState(null)

  const amenityIcons = {
    pool: <Pool />,
    wifi: <Wifi />,
    restaurant: <Restaurant />,
    spa: <Spa />,
    parking: <LocalParking />
  }

  const galleryImages = [
    hotel.image,
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945'
  ]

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

  const mockReviews = [
    { id: 1, name: 'Rajesh Kumar', rating: 5, comment: 'Excellent service and beautiful property!', date: '2024-10-15' },
    { id: 2, name: 'Priya Sharma', rating: 4, comment: 'Great location and comfortable rooms.', date: '2024-10-10' },
    { id: 3, name: 'Amit Patel', rating: 5, comment: 'Highly recommended! Will visit again.', date: '2024-10-05' }
  ]

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          {hotel.name}
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LocationOn color="action" fontSize="small" />
            <Typography color="text.secondary">{hotel.city}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Star sx={{ color: '#ffa726' }} fontSize="small" />
            <Typography fontWeight="600">{hotel.rating}</Typography>
            <Typography color="text.secondary">({mockReviews.length} reviews)</Typography>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={1} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Box
            component="img"
            src={hotel.image}
            alt={hotel.name}
            sx={{
              width: '100%',
              height: 400,
              objectFit: 'cover',
              borderRadius: 2,
              cursor: 'pointer'
            }}
            onClick={() => setSelectedImage(hotel.image)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <Grid container spacing={1}>
            {galleryImages.slice(1).map((img, idx) => (
              <Grid item xs={6} key={idx}>
                <Box
                  component="img"
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  sx={{
                    width: '100%',
                    height: 130,
                    objectFit: 'cover',
                    borderRadius: 2,
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedImage(img)}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom fontWeight="600">
              About this property
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {hotel.description}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Experience luxury and comfort at {hotel.name}. Our property offers world-class amenities
              and exceptional service to make your stay memorable. Located in the heart of {hotel.city},
              we provide easy access to major attractions and business districts.
            </Typography>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom fontWeight="600">
              Amenities
            </Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              {hotel.amenities.map(amenity => (
                <Grid item xs={6} sm={4} key={amenity}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle color="success" fontSize="small" />
                    <Typography textTransform="capitalize">{amenity}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom fontWeight="600">
              Room Types
            </Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              {hotel.roomTypes && Object.entries(hotel.roomTypes).map(([key, room]) => (
                <Grid item xs={12} sm={6} key={key}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {room.name}
                      </Typography>
                      <Typography variant="h5" color="primary">
                        ₹{room.pricePerNight}
                        <Typography component="span" variant="body2" color="text.secondary">
                          /night
                        </Typography>
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom fontWeight="600">
              Guest Reviews
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" fontWeight="bold">
                  {hotel.rating}
                </Typography>
                <Rating value={hotel.rating} precision={0.1} readOnly />
                <Typography variant="body2" color="text.secondary">
                  {mockReviews.length} reviews
                </Typography>
              </Box>
            </Box>
            <Divider sx={{ my: 2 }} />
            {mockReviews.map(review => (
              <Box key={review.id} sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                  <Avatar>{review.name[0]}</Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" fontWeight="600">
                      {review.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={review.rating} size="small" readOnly />
                      <Typography variant="caption" color="text.secondary">
                        {new Date(review.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {review.comment}
                    </Typography>
                  </Box>
                </Box>
                <Divider sx={{ mt: 2 }} />
              </Box>
            ))}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
            <Typography variant="h6" gutterBottom fontWeight="600">
              Book this property
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 3 }}>
              <Typography variant="h4" color="primary" fontWeight="bold">
                ₹{hotel.price}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                /night
              </Typography>
            </Box>

            <TextField
              fullWidth
              type="date"
              label="Check-in"
              value={checkIn}
              onChange={(e)=>setCheckIn(e.target.value)}
              InputLabelProps={{shrink:true}}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              type="date"
              label="Check-out"
              value={checkOut}
              onChange={(e)=>setCheckOut(e.target.value)}
              InputLabelProps={{shrink:true}}
              sx={{ mb: 2 }}
            />

            <TextField
              select
              fullWidth
              label="Adults"
              value={adults}
              onChange={(e)=>setAdults(Number(e.target.value))}
              sx={{ mb: 2 }}
            >
              {[1,2,3,4,5,6,7,8,9].map(n=> <MenuItem key={n} value={n}>{n} adults</MenuItem>)}
            </TextField>

            <TextField
              select
              fullWidth
              label="Children"
              value={children}
              onChange={(e)=>setChildren(Number(e.target.value))}
              sx={{ mb: 2 }}
            >
              {[0,1,2,3,4].map(n=> <MenuItem key={n} value={n}>{n} children</MenuItem>)}
            </TextField>

            {hotel.roomTypes && (
              <TextField
                select
                fullWidth
                label="Room type"
                value={roomType}
                onChange={(e)=>setRoomType(e.target.value)}
                sx={{ mb: 2 }}
              >
                {Object.entries(hotel.roomTypes).map(([key, info]) => (
                  <MenuItem key={key} value={key}>{info.name} — ₹{info.pricePerNight}/night</MenuItem>
                ))}
              </TextField>
            )}

            <TextField
              select
              fullWidth
              label="Payment"
              value={paymentMethod}
              onChange={(e)=>setPaymentMethod(e.target.value)}
              sx={{ mb: 2 }}
            >
              <MenuItem value="pay_at_hotel">Pay at hotel</MenuItem>
              <MenuItem value="online">Pay online (simulate)</MenuItem>
            </TextField>

            <Divider sx={{ my: 2 }} />

            <TextField
              fullWidth
              placeholder="Coupon code"
              value={coupon}
              onChange={(e)=>setCoupon(e.target.value)}
              sx={{ mb: 1 }}
            />
            <Button
              size="small"
              variant="outlined"
              onClick={handleApplyCoupon}
              sx={{ mb: 2 }}
            >
              Apply Coupon
            </Button>

            <Button
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              startIcon={<Person />}
              onClick={handleBook}
            >
              Reserve Now
            </Button>

            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, textAlign: 'center' }}>
              You won't be charged yet
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Dialog open={!!selectedImage} onClose={() => setSelectedImage(null)} maxWidth="lg">
        <Box sx={{ position: 'relative' }}>
          <Button
            onClick={() => setSelectedImage(null)}
            sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
            variant="contained"
          >
            <Close />
          </Button>
          {selectedImage && (
            <img src={selectedImage} alt="Full size" style={{ width: '100%', maxHeight: '90vh', objectFit: 'contain' }} />
          )}
        </Box>
      </Dialog>
    </Container>
  )
}
