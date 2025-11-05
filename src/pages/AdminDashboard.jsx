import React, { useMemo } from 'react'
import { Box, Typography, Grid, Card, CardContent } from '@mui/material'
import { getBookings } from '../lib/bookings'
import { getCarBookings } from '../lib/carBookings'

export default function AdminDashboard(){
  const bookings = useMemo(() => getBookings(), [])
  const carBookings = useMemo(() => getCarBookings(), [])

  const totalHotelRevenue = bookings.reduce((s,b)=> s + (b.price || 0), 0)
  const totalCarRevenue = carBookings.reduce((s,c)=> s + (c.total || 0), 0)
  const totalRevenue = totalHotelRevenue + totalCarRevenue

  // popular cities from hotel bookings
  const cityCounts = bookings.reduce((acc, b) => { acc[b.city] = (acc[b.city]||0) + 1; return acc }, {})
  const popularCities = Object.entries(cityCounts).sort((a,b)=>b[1]-a[1]).slice(0,5)

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total bookings</Typography>
              <Typography variant="h4">{bookings.length + carBookings.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total revenue</Typography>
              <Typography variant="h4">₹{totalRevenue}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Hotel bookings</Typography>
              <Typography variant="h4">{bookings.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6">Top cities</Typography>
        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
          {popularCities.map(([city, count]) => (
            <Card key={city} sx={{ p: 1 }}>
              <CardContent>
                <Typography>{city}</Typography>
                <Typography color="text.secondary">{count} bookings</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
