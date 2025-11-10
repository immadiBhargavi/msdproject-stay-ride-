import React from 'react'
import { Container, Typography, Box, Button, Grid, Card, CardContent } from '@mui/material'
import { Hotel, DirectionsCar, Star } from '@mui/icons-material'
import { Link } from 'react-router-dom'

export default function HomeSimple() {
  return (
    <Box>
      {/* Hero */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8, textAlign: 'center' }}>
        <Container>
          <Typography variant="h2" gutterBottom fontWeight="bold">
            Welcome to HotelBook
          </Typography>
          <Typography variant="h5" sx={{ mb: 4 }}>
            Book Hotels & Rides with Ease
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" size="large" sx={{ bgcolor: 'white', color: 'primary.main' }}>
              Explore Hotels
            </Button>
            <Button variant="outlined" size="large" sx={{ borderColor: 'white', color: 'white' }}>
              Book a Ride
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features */}
      <Container sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom textAlign="center" fontWeight="bold">
          Our Services
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <Hotel sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom fontWeight="600">
                  Hotel Booking
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Browse 20+ premium hotels across India with best prices
                </Typography>
                <Button variant="contained" component={Link} to="/hotel/h1">
                  View Hotels
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <DirectionsCar sx={{ fontSize: 60, color: 'secondary.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom fontWeight="600">
                  Ride Booking
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  10 vehicle types with dynamic pricing and eco-friendly options
                </Typography>
                <Button variant="contained" color="secondary" component={Link} to="/ride">
                  Book a Ride
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Stats */}
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Why Choose Us?
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {[
              { number: '20+', label: 'Hotels' },
              { number: '10', label: 'Vehicle Types' },
              { number: '100+', label: 'Features' }
            ].map((stat) => (
              <Grid item xs={12} md={4} key={stat.label}>
                <Box>
                  <Typography variant="h2" color="primary" fontWeight="bold">
                    {stat.number}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA */}
        <Box sx={{ mt: 8, p: 4, bgcolor: 'primary.light', borderRadius: 2, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom fontWeight="600">
            Ready to Get Started?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Sign up now and get exclusive deals
          </Typography>
          <Button variant="contained" size="large" component={Link} to="/register">
            Create Account
          </Button>
        </Box>
      </Container>
    </Box>
  )
}
