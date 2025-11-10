import React from 'react'
import { Box, Typography, CircularProgress, keyframes } from '@mui/material'
import { Hotel } from '@mui/icons-material'

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
`

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

export default function SplashScreen() {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        zIndex: 9999,
        animation: `${fadeIn} 0.5s ease-in`
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3
        }}
      >
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: `${pulse} 2s ease-in-out infinite`
          }}
        >
          <Hotel sx={{ fontSize: 60, color: 'white' }} />
        </Box>
        
        <Typography
          variant="h3"
          sx={{
            color: 'white',
            fontWeight: 800,
            letterSpacing: 2
          }}
        >
          HotelBook
        </Typography>
        
        <CircularProgress
          size={40}
          thickness={4}
          sx={{
            color: 'white',
            mt: 2
          }}
        />
        
        <Typography
          variant="body1"
          sx={{
            color: 'rgba(255,255,255,0.9)',
            mt: 1
          }}
        >
          Loading your perfect stay...
        </Typography>
      </Box>
    </Box>
  )
}
