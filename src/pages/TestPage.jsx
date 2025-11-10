import React from 'react'
import { Box, Typography, Button } from '@mui/material'

export default function TestPage() {
  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h3" gutterBottom>
        ✅ React is Working!
      </Typography>
      <Typography variant="h5" color="primary" gutterBottom>
        HotelBook Platform
      </Typography>
      <Button variant="contained" size="large">
        Test Button
      </Button>
    </Box>
  )
}
