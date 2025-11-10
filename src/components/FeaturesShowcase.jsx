import React from 'react'
import { Box, Container, Typography, Grid, Paper } from '@mui/material'
import {
  Verified, LocalOffer, Support, Security,
  Speed, Favorite, Map, Payment
} from '@mui/icons-material'

const features = [
  {
    icon: <Verified />,
    title: 'Verified Properties',
    description: 'All hotels are verified and quality-checked for your safety and comfort'
  },
  {
    icon: <LocalOffer />,
    title: 'Best Price Guarantee',
    description: 'Find the lowest prices or we\'ll refund the difference'
  },
  {
    icon: <Support />,
    title: '24/7 Support',
    description: 'Round-the-clock customer support for all your booking needs'
  },
  {
    icon: <Security />,
    title: 'Secure Booking',
    description: 'Your data is protected with industry-standard encryption'
  },
  {
    icon: <Speed />,
    title: 'Instant Confirmation',
    description: 'Get immediate booking confirmation via email and SMS'
  },
  {
    icon: <Favorite />,
    title: 'Save Favorites',
    description: 'Create wishlists and save your favorite properties'
  },
  {
    icon: <Map />,
    title: 'Interactive Maps',
    description: 'Explore hotels on interactive maps with nearby attractions'
  },
  {
    icon: <Payment />,
    title: 'Flexible Payment',
    description: 'Multiple payment options including pay at hotel'
  }
]

export default function FeaturesShowcase() {
  return (
    <Box sx={{ py: 8, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            gutterBottom
            fontWeight="bold"
            sx={{ fontSize: { xs: '2rem', md: '3rem' } }}
          >
            Why Choose HotelBook?
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Experience the best in hotel booking with our premium features
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 4,
                    borderColor: 'primary.main',
                    '& .feature-icon': {
                      transform: 'scale(1.1) rotate(5deg)',
                      color: 'primary.main'
                    }
                  }
                }}
              >
                <Box
                  className="feature-icon"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    bgcolor: 'primary.light',
                    color: 'primary.main',
                    mb: 2,
                    transition: 'all 0.3s ease',
                    '& svg': {
                      fontSize: 32
                    }
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom fontWeight="600">
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
