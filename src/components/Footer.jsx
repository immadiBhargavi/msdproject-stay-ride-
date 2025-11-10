import React from 'react'
import { Box, Container, Grid, Typography, Link, IconButton, Divider } from '@mui/material'
import { Facebook, Twitter, Instagram, LinkedIn, YouTube } from '@mui/icons-material'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        borderTop: 1,
        borderColor: 'divider',
        py: 6,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="primary" gutterBottom fontWeight="bold">
              HotelBook
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Your trusted partner for finding the perfect accommodation worldwide. Book with confidence.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" color="primary" aria-label="Facebook">
                <Facebook />
              </IconButton>
              <IconButton size="small" color="primary" aria-label="Twitter">
                <Twitter />
              </IconButton>
              <IconButton size="small" color="primary" aria-label="Instagram">
                <Instagram />
              </IconButton>
              <IconButton size="small" color="primary" aria-label="LinkedIn">
                <LinkedIn />
              </IconButton>
              <IconButton size="small" color="primary" aria-label="YouTube">
                <YouTube />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="600">
              Company
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#" color="text.secondary" underline="hover">About Us</Link>
              <Link href="#" color="text.secondary" underline="hover">Careers</Link>
              <Link href="#" color="text.secondary" underline="hover">Press</Link>
              <Link href="#" color="text.secondary" underline="hover">Blog</Link>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="600">
              Support
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#" color="text.secondary" underline="hover">Help Center</Link>
              <Link href="#" color="text.secondary" underline="hover">Safety Information</Link>
              <Link href="#" color="text.secondary" underline="hover">Cancellation Options</Link>
              <Link href="#" color="text.secondary" underline="hover">Contact Us</Link>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom fontWeight="600">
              Legal
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#" color="text.secondary" underline="hover">Terms of Service</Link>
              <Link href="#" color="text.secondary" underline="hover">Privacy Policy</Link>
              <Link href="#" color="text.secondary" underline="hover">Cookie Policy</Link>
              <Link href="#" color="text.secondary" underline="hover">Sitemap</Link>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} HotelBook. All rights reserved.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Made with ❤️ in India
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
