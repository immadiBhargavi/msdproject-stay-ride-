import React, { useMemo } from 'react'
import {
  Box, Typography, Grid, Card, CardContent, Container, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, LinearProgress
} from '@mui/material'
import {
  TrendingUp, Hotel, DirectionsCar, AttachMoney,
  People, LocationOn, CalendarToday
} from '@mui/icons-material'
import { getBookings } from '../lib/bookings'
import { getCarBookings } from '../lib/carBookings'

export default function AdminDashboard(){
  const bookings = useMemo(() => getBookings(), [])
  const carBookings = useMemo(() => getCarBookings(), [])

  const totalHotelRevenue = bookings.reduce((s,b)=> s + (b.price || 0), 0)
  const totalCarRevenue = carBookings.reduce((s,c)=> s + (c.total || 0), 0)
  const totalRevenue = totalHotelRevenue + totalCarRevenue

  const cityCounts = bookings.reduce((acc, b) => { 
    acc[b.city] = (acc[b.city]||0) + 1
    return acc 
  }, {})
  const popularCities = Object.entries(cityCounts).sort((a,b)=>b[1]-a[1]).slice(0,5)

  const recentBookings = [...bookings, ...carBookings.map(c => ({...c, type: 'car'}))]
    .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10)

  const stats = [
    {
      title: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: <AttachMoney />,
      color: '#4caf50',
      change: '+12.5%'
    },
    {
      title: 'Hotel Bookings',
      value: bookings.length,
      icon: <Hotel />,
      color: '#2196f3',
      change: '+8.2%'
    },
    {
      title: 'Car Rentals',
      value: carBookings.length,
      icon: <DirectionsCar />,
      color: '#ff9800',
      change: '+15.3%'
    },
    {
      title: 'Total Customers',
      value: new Set([...bookings.map(b => b.userId), ...carBookings.map(c => c.userId)]).size,
      icon: <People />,
      color: '#9c27b0',
      change: '+5.7%'
    }
  ]

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Overview of your business performance
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      bgcolor: stat.color,
                      color: 'white',
                      p: 1,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {stat.icon}
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TrendingUp fontSize="small" color="success" />
                  <Typography variant="body2" color="success.main">
                    {stat.change}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    vs last month
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Top Destinations
              </Typography>
              <Box sx={{ mt: 2 }}>
                {popularCities.length === 0 ? (
                  <Typography color="text.secondary">No bookings yet</Typography>
                ) : (
                  popularCities.map(([city, count], index) => {
                    const maxCount = popularCities[0][1]
                    const percentage = (count / maxCount) * 100
                    return (
                      <Box key={city} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LocationOn fontSize="small" color="action" />
                            <Typography variant="body2">{city}</Typography>
                          </Box>
                          <Typography variant="body2" fontWeight="600">
                            {count} bookings
                          </Typography>
                        </Box>
                        <LinearProgress 
                          variant="determinate" 
                          value={percentage} 
                          sx={{ height: 8, borderRadius: 1 }}
                        />
                      </Box>
                    )
                  })
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Revenue Breakdown
              </Typography>
              <Box sx={{ mt: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Hotel color="primary" />
                    <Typography>Hotel Bookings</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight="600">
                    ₹{totalHotelRevenue.toLocaleString()}
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={totalRevenue ? (totalHotelRevenue / totalRevenue) * 100 : 0} 
                  sx={{ height: 8, borderRadius: 1, mb: 3 }}
                />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DirectionsCar color="secondary" />
                    <Typography>Car Rentals</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight="600">
                    ₹{totalCarRevenue.toLocaleString()}
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={totalRevenue ? (totalCarRevenue / totalRevenue) * 100 : 0}
                  color="secondary"
                  sx={{ height: 8, borderRadius: 1 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Recent Bookings
              </Typography>
              <TableContainer component={Paper} elevation={0} sx={{ mt: 2 }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Type</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Property/Car</TableCell>
                      <TableCell>City</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentBookings.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} align="center">
                          <Typography color="text.secondary">No bookings yet</Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      recentBookings.map((booking) => (
                        <TableRow key={booking.id} hover>
                          <TableCell>
                            <Chip 
                              icon={booking.type === 'car' ? <DirectionsCar /> : <Hotel />}
                              label={booking.type === 'car' ? 'Car' : 'Hotel'}
                              size="small"
                              color={booking.type === 'car' ? 'secondary' : 'primary'}
                            />
                          </TableCell>
                          <TableCell>{booking.userEmail}</TableCell>
                          <TableCell>{booking.hotelName || booking.carName}</TableCell>
                          <TableCell>{booking.city}</TableCell>
                          <TableCell>
                            {new Date(booking.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>₹{booking.price || booking.total}</TableCell>
                          <TableCell>
                            <Chip 
                              label={booking.paid ? 'Paid' : 'Pending'}
                              size="small"
                              color={booking.paid ? 'success' : 'warning'}
                            />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}
