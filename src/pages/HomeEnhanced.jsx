import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Container, Grid, Box, TextField, InputAdornment, Paper,
  Slider, FormGroup, FormControlLabel, Checkbox, Select, InputLabel, FormControl, MenuItem, Typography
} from '@mui/material'
import { Search as SearchIcon, LocationOn } from '@mui/icons-material'
import HeroSection from '../components/HeroSection'
import HotelCard from '../components/HotelCard'
import FeaturesShowcase from '../components/FeaturesShowcase'
import Testimonials from '../components/Testimonials'
import MapView from '../components/MapView'
import SAMPLE from '../lib/sampleHotels'
import { getFavorites, toggleFavorite } from '../lib/favorites'
import { useNotification } from '../contexts/NotificationContext'

export default function HomeEnhanced() {
  const [favorites, setFavorites] = useState(() => getFavorites())
  const [focusedCoords, setFocusedCoords] = useState(null)
  const [priceRange, setPriceRange] = useState([50, 350])
  const [minRating, setMinRating] = useState(0)
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [selectedCity, setSelectedCity] = useState('')
  const searchRef = useRef(null)
  const { showSuccess } = useNotification()
  const navigate = useNavigate()

  const filteredHotels = SAMPLE.filter(h => {
    if(selectedCity && h.city.toLowerCase() !== selectedCity.toLowerCase()) return false
    if(h.price < priceRange[0] || h.price > priceRange[1]) return false
    if(minRating && h.rating < minRating) return false
    if(selectedAmenities.length){
      for(const a of selectedAmenities) if(!h.amenities.includes(a)) return false
    }
    return true
  })

  const defaultCenter = [20.5937, 78.9629]
  const mapCenter = focusedCoords || (selectedCity
    ? (SAMPLE.find(h => h.city.toLowerCase() === selectedCity.toLowerCase()) 
        ? [SAMPLE.find(h => h.city.toLowerCase() === selectedCity.toLowerCase()).lat, 
           SAMPLE.find(h => h.city.toLowerCase() === selectedCity.toLowerCase()).lng] 
        : defaultCenter)
    : defaultCenter)

  const mapZoom = focusedCoords ? 12 : (selectedCity ? 10 : 5)

  function handleToggleFav(id){
    const updated = toggleFavorite(id)
    setFavorites(updated)
    const hotel = SAMPLE.find(h => h.id === id)
    if(updated.includes(id)) {
      showSuccess(`${hotel?.name} added to favorites!`)
    }
  }

  function handleLocateHotel(hotel){
    if(hotel && hotel.lat && hotel.lng){
      setFocusedCoords([hotel.lat, hotel.lng])
      setSelectedCity(hotel.city)
      // Scroll to map
      setTimeout(() => {
        document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  const handleSearchClick = () => {
    searchRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const uniqueCities = [...new Set(SAMPLE.map(h => h.city))].sort()

  return (
    <Box sx={{ bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <HeroSection onSearchClick={handleSearchClick} />

      {/* Features Showcase */}
      <FeaturesShowcase />

      {/* Search and Filters Section */}
      <Container maxWidth="xl" sx={{ py: 6 }} ref={searchRef}>
        <Typography variant="h4" gutterBottom fontWeight="bold" textAlign="center" sx={{ mb: 4 }}>
          Find Your Perfect Stay
        </Typography>

        {/* Search Bar */}
        <Paper sx={{ p: 3, mb: 4, boxShadow: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search by hotel name..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>City</InputLabel>
                <Select
                  value={selectedCity}
                  label="City"
                  onChange={(e) => setSelectedCity(e.target.value)}
                  startAdornment={
                    <InputAdornment position="start">
                      <LocationOn />
                    </InputAdornment>
                  }
                >
                  <MenuItem value="">All Cities</MenuItem>
                  {uniqueCities.map(city => (
                    <MenuItem key={city} value={city}>{city}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                type="date"
                label="Check-in"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                type="date"
                label="Check-out"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Filters */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom fontWeight="600">
            Filters
          </Typography>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" gutterBottom>
                Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
              </Typography>
              <Slider
                value={priceRange}
                onChange={(e, v) => setPriceRange(v)}
                min={50}
                max={500}
                valueLabelDisplay="auto"
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth>
                <InputLabel>Min Rating</InputLabel>
                <Select
                  value={minRating}
                  label="Min Rating"
                  onChange={e => setMinRating(Number(e.target.value))}
                >
                  <MenuItem value={0}>Any</MenuItem>
                  <MenuItem value={3}>3+ Stars</MenuItem>
                  <MenuItem value={4}>4+ Stars</MenuItem>
                  <MenuItem value={4.5}>4.5+ Stars</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" gutterBottom>
                Amenities
              </Typography>
              <FormGroup row>
                {['pool', 'wifi', 'spa', 'restaurant', 'parking'].map(amenity => (
                  <FormControlLabel
                    key={amenity}
                    control={
                      <Checkbox
                        checked={selectedAmenities.includes(amenity)}
                        onChange={(e) => setSelectedAmenities(prev =>
                          e.target.checked ? [...prev, amenity] : prev.filter(x => x !== amenity)
                        )}
                      />
                    }
                    label={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                  />
                ))}
              </FormGroup>
            </Grid>
          </Grid>
        </Paper>

        {/* Results Count */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" color="text.secondary">
            {filteredHotels.length} properties found
          </Typography>
        </Box>

        {/* Hotel Cards Grid */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {filteredHotels.map(hotel => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={hotel.id}>
              <HotelCard
                hotel={hotel}
                isFavorite={favorites.includes(hotel.id)}
                onToggleFavorite={handleToggleFav}
                onLocate={handleLocateHotel}
              />
            </Grid>
          ))}
        </Grid>

        {/* Map View */}
        <Box id="map-section" sx={{ mb: 6 }}>
          <Typography variant="h5" gutterBottom fontWeight="600">
            Explore on Map
          </Typography>
          <Paper sx={{ overflow: 'hidden', borderRadius: 2 }}>
            <MapView
              items={filteredHotels}
              height={500}
              center={mapCenter}
              zoom={mapZoom}
            />
          </Paper>
        </Box>
      </Container>

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Subscribe to Our Newsletter
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Get exclusive deals and travel tips delivered to your inbox
          </Typography>
          <Box
            component="form"
            sx={{
              display: 'flex',
              gap: 2,
              maxWidth: 500,
              mx: 'auto',
              flexDirection: { xs: 'column', sm: 'row' }
            }}
          >
            <TextField
              fullWidth
              placeholder="Enter your email"
              variant="outlined"
              sx={{
                bgcolor: 'white',
                borderRadius: 1,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { border: 'none' }
                }
              }}
            />
            <Box
              component="button"
              sx={{
                px: 4,
                py: 1.5,
                bgcolor: 'secondary.main',
                color: 'white',
                border: 'none',
                borderRadius: 1,
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                '&:hover': {
                  bgcolor: 'secondary.dark'
                }
              }}
            >
              Subscribe
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
