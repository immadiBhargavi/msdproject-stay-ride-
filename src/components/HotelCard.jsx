import React from 'react'
import { Link } from 'react-router-dom'
import {
  Card, CardContent, CardMedia, Typography, Box, Rating,
  IconButton, Chip, Button, Fade
} from '@mui/material'
import {
  Favorite, FavoriteBorder, LocationOn, Star,
  Wifi, Pool, Restaurant, Spa, LocalParking
} from '@mui/icons-material'

const amenityIcons = {
  wifi: <Wifi fontSize="small" />,
  pool: <Pool fontSize="small" />,
  restaurant: <Restaurant fontSize="small" />,
  spa: <Spa fontSize="small" />,
  parking: <LocalParking fontSize="small" />
}

export default function HotelCard({ hotel, isFavorite, onToggleFavorite, onLocate }) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <Fade in timeout={500}>
      <Card
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 12px 24px rgba(0,0,0,0.15)'
          }
        }}
      >
        {/* Image Section */}
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <CardMedia
            component="img"
            height="250"
            image={hotel.image}
            alt={hotel.name}
            sx={{
              transition: 'transform 0.3s ease',
              transform: isHovered ? 'scale(1.1)' : 'scale(1)'
            }}
          />
          
          {/* Overlay gradient */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7))',
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />

          {/* Favorite button */}
          <IconButton
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onToggleFavorite(hotel.id)
            }}
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              bgcolor: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(10px)',
              '&:hover': {
                bgcolor: 'white',
                transform: 'scale(1.1)'
              },
              transition: 'all 0.2s ease'
            }}
          >
            {isFavorite ? (
              <Favorite sx={{ color: '#f44336' }} />
            ) : (
              <FavoriteBorder />
            )}
          </IconButton>

          {/* Rating badge */}
          <Chip
            icon={<Star sx={{ color: '#ffa726 !important' }} />}
            label={hotel.rating}
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              bgcolor: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(10px)',
              fontWeight: 600
            }}
          />

          {/* View on map button */}
          <Button
            size="small"
            startIcon={<LocationOn />}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onLocate(hotel)
            }}
            sx={{
              position: 'absolute',
              bottom: 12,
              left: 12,
              bgcolor: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(10px)',
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateY(0)' : 'translateY(10px)',
              transition: 'all 0.3s ease',
              '&:hover': {
                bgcolor: 'white'
              }
            }}
          >
            View on Map
          </Button>
        </Box>

        {/* Content Section */}
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              fontWeight: 600,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {hotel.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 0.5 }}>
            <LocationOn sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {hotel.city}
            </Typography>
          </Box>

          <Rating value={hotel.rating} precision={0.5} readOnly size="small" sx={{ mb: 1 }} />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: '40px'
            }}
          >
            {hotel.description}
          </Typography>

          {/* Amenities */}
          <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
            {hotel.amenities.slice(0, 4).map((amenity) => (
              <Box
                key={amenity}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1,
                  py: 0.5,
                  bgcolor: 'action.hover',
                  borderRadius: 1,
                  color: 'text.secondary'
                }}
              >
                {amenityIcons[amenity]}
              </Box>
            ))}
          </Box>

          {/* Price and CTA */}
          <Box
            sx={{
              mt: 'auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Box>
              <Typography variant="h5" color="primary" fontWeight="bold">
                ₹{hotel.price}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                per night
              </Typography>
            </Box>
            <Button
              component={Link}
              to={`/hotel/${hotel.id}`}
              variant="contained"
              size="small"
              sx={{
                px: 2,
                fontWeight: 600,
                boxShadow: 2,
                '&:hover': {
                  boxShadow: 4
                }
              }}
            >
              Book Now
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Fade>
  )
}
