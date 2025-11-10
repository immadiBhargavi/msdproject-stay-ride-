import React from 'react'
import { Box, Container, Typography, Card, CardContent, Avatar, Rating, Grid } from '@mui/material'
import { FormatQuote } from '@mui/icons-material'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=667eea&color=fff',
    rating: 5,
    comment: 'Amazing experience! Found the perfect hotel for my family vacation. The booking process was smooth and hassle-free.',
    date: 'October 2024'
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    location: 'Delhi',
    avatar: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=764ba2&color=fff',
    rating: 5,
    comment: 'Best hotel booking platform I\'ve used. Great prices, excellent customer service, and a wide variety of options.',
    date: 'September 2024'
  },
  {
    id: 3,
    name: 'Anita Desai',
    location: 'Bangalore',
    avatar: 'https://ui-avatars.com/api/?name=Anita+Desai&background=f093fb&color=fff',
    rating: 4,
    comment: 'Love the user interface and the map feature. Made it so easy to find hotels near my business meetings.',
    date: 'November 2024'
  }
]

export default function Testimonials() {
  return (
    <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            gutterBottom
            fontWeight="bold"
            sx={{ fontSize: { xs: '2rem', md: '3rem' } }}
          >
            What Our Guests Say
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Real experiences from real travelers
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={testimonial.id}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <FormatQuote
                    sx={{
                      fontSize: 48,
                      color: 'primary.main',
                      opacity: 0.2,
                      position: 'absolute',
                      top: 16,
                      right: 16
                    }}
                  />
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      sx={{ width: 60, height: 60, mr: 2 }}
                    />
                    <Box>
                      <Typography variant="h6" fontWeight="600">
                        {testimonial.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {testimonial.location}
                      </Typography>
                    </Box>
                  </Box>

                  <Rating value={testimonial.rating} readOnly sx={{ mb: 2 }} />

                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ mb: 2, fontStyle: 'italic' }}
                  >
                    "{testimonial.comment}"
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {testimonial.date}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
