import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Container, Grid, Box, TextField, InputAdornment, Paper,
  Slider, FormGroup, FormControlLabel, Checkbox, Select, InputLabel, 
  FormControl, MenuItem, Typography, Button, Tabs, Tab, Chip, Avatar,
  Card, CardContent, CardMedia, IconButton, Fade, Zoom, Grow, Badge,
  Tooltip, Divider, Stack, AvatarGroup
} from '@mui/material'
import {
  Search as SearchIcon, LocationOn, TrendingUp, Verified,
  LocalOffer, Star, FilterList, ViewModule, ViewList,
  Sort, CalendarMonth, Person, AttachMoney, Favorite,
  FavoriteBorder, Share, BookmarkBorder, Bookmark,
  DirectionsCar, Flight, Hotel as HotelIcon, Restaurant,
  Spa, Pool, Wifi, LocalParking, AcUnit, Pets, AccessibleForward
} from '@mui/icons-material'
import SAMPLE from '../lib/sampleHotels'
import CARS from '../lib/sampleCars'
import { getFavorites, toggleFavorite } from '../lib/favorites'
import { useNotification } from '../contexts/NotificationContext'
import { Link } from 'react-router-dom'

export default function HomeAdvanced() {
  const [favorites, setFavorites] = useState(() => getFavorites())
  const [viewMode, setViewMode] = useState('grid') // grid or list
  const [priceRange, setPriceRange] = useState([50, 350])
  const [minRating, setMinRating] = useState(0)
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [selectedCity, setSelectedCity] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('recommended')
  const [activeTab, setActiveTab] = useState(0) // 0: Hotels, 1: Rides, 2: Cars
  const searchRef = useRef(null)
  const { showSuccess } = useNotification()
  const navigate = useNavigate()

  const filteredHotels = SAMPLE.filter(h => {
    if(selectedCity && h.city.toLowerCase() !== selectedCity.toLowerCase()) return false
    if(searchQuery && !h.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    if(h.price < priceRange[0] || h.price > priceRange[1]) return false
    if(minRating && h.rating < minRating) return false
    if(selectedAmenities.length){
      for(const a of selectedAmenities) if(!h.amenities.includes(a)) return false
    }
    return true
  }).sort((a, b) => {
    if(sortBy === 'price_low') return a.price - b.price
    if(sortBy === 'price_high') return b.price - a.price
    if(sortBy === 'rating') return b.rating - a.rating
    return 0 // recommended
  })

  function handleToggleFav(id){
    const updated = toggleFavorite(id)
    setFavorites(updated)
    const hotel = SAMPLE.find(h => h.id === id)
    if(updated.includes(id)) {
      showSuccess(`${hotel?.name} added to favorites!`)
    }
  }

  const uniqueCities = [...new Set(SAMPLE.map(h => h.city))].sort()

  const amenityIcons = {
    pool: <Pool fontSize="small" />,
    wifi: <Wifi fontSize="small" />,
    restaurant: <Restaurant fontSize="small" />,
    spa: <Spa fontSize="small" />,
    parking: <LocalParking fontSize="small" />
  }

  return (
    <Box sx={{ bgcolor: 'background.default' }}>
      {/* Hero Section - Modern Gradient */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            zIndex: 0
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '3.5rem' },
                  fontWeight: 800,
                  mb: 2,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                Discover Your Perfect Stay
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontSize: { xs: '1rem', md: '1.5rem' },
                  mb: 4,
                  opacity: 0.95,
                  maxWidth: '800px',
                  mx: 'auto'
                }}
              >
                Book hotels, rides, and cars with the best prices and exclusive deals
              </Typography>
              
              {/* Stats */}
              <Stack direction="row" spacing={4} justifyContent="center" sx={{ mt: 4 }}>
                {[
                  { number: '20+', label: 'Hotels', icon: <HotelIcon /> },
                  { number: '10', label: 'Vehicle Types', icon: <DirectionsCar /> },
                  { number: '100+', label: 'Features', icon: <Star /> }
                ].map((stat, i) => (
                  <Zoom in timeout={1000 + i * 200} key={i}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box sx={{ fontSize: 40, mb: 1 }}>{stat.icon}</Box>
                      <Typography variant="h4" fontWeight="bold">{stat.number}</Typography>
                      <Typography variant="body2">{stat.label}</Typography>
                    </Box>
                  </Zoom>
                ))}
              </Stack>
            </Box>
          </Fade>

          {/* Advanced Search Card */}
          <Grow in timeout={1200}>
            <Paper
              elevation={8}
              sx={{
                p: 3,
                borderRadius: 3,
                backdropFilter: 'blur(10px)',
                bgcolor: 'rgba(255,255,255,0.95)'
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(e, v) => setActiveTab(v)}
                sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab icon={<HotelIcon />} label="Hotels" />
                <Tab icon={<DirectionsCar />} label="Rides" />
                <Tab icon={<Flight />} label="Cars" />
              </Tabs>

              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    placeholder="Where are you going?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="primary" />
                        </InputAdornment>
                      ),
                    }}
                  />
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
                <Grid item xs={12} md={2}>
                  <TextField
                    fullWidth
                    select
                    label="Guests"
                    defaultValue="2"
                  >
                    {[1,2,3,4,5,6].map(n => (
                      <MenuItem key={n} value={n}>{n} Guests</MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<SearchIcon />}
                    sx={{ height: '56px' }}
                  >
                    Search
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grow>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 6 }}>
        {/* Filters and Sort Bar */}
        <Paper elevation={2} sx={{ p: 2, mb: 4, borderRadius: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>City</InputLabel>
                <Select
                  value={selectedCity}
                  label="City"
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  <MenuItem value="">All Cities</MenuItem>
                  {uniqueCities.map(city => (
                    <MenuItem key={city} value={city}>{city}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Rating</InputLabel>
                <Select
                  value={minRating}
                  label="Rating"
                  onChange={e => setMinRating(Number(e.target.value))}
                >
                  <MenuItem value={0}>Any</MenuItem>
                  <MenuItem value={3}>3+ ⭐</MenuItem>
                  <MenuItem value={4}>4+ ⭐</MenuItem>
                  <MenuItem value={4.5}>4.5+ ⭐</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Price: ₹{priceRange[0]} - ₹{priceRange[1]}
                </Typography>
                <Slider
                  value={priceRange}
                  onChange={(e, v) => setPriceRange(v)}
                  min={50}
                  max={500}
                  size="small"
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={e => setSortBy(e.target.value)}
                >
                  <MenuItem value="recommended">Recommended</MenuItem>
                  <MenuItem value="price_low">Price: Low to High</MenuItem>
                  <MenuItem value="price_high">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Highest Rated</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <Stack direction="row" spacing={1} justifyContent="flex-end">
                <Tooltip title="Grid View">
                  <IconButton
                    color={viewMode === 'grid' ? 'primary' : 'default'}
                    onClick={() => setViewMode('grid')}
                  >
                    <ViewModule />
                  </IconButton>
                </Tooltip>
                <Tooltip title="List View">
                  <IconButton
                    color={viewMode === 'list' ? 'primary' : 'default'}
                    onClick={() => setViewMode('list')}
                  >
                    <ViewList />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>

          {/* Amenity Filters */}
          <Box sx={{ mt: 2 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {['pool', 'wifi', 'spa', 'restaurant', 'parking'].map(amenity => (
                <Chip
                  key={amenity}
                  icon={amenityIcons[amenity]}
                  label={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                  onClick={() => setSelectedAmenities(prev =>
                    prev.includes(amenity) ? prev.filter(x => x !== amenity) : [...prev, amenity]
                  )}
                  color={selectedAmenities.includes(amenity) ? 'primary' : 'default'}
                  variant={selectedAmenities.includes(amenity) ? 'filled' : 'outlined'}
                />
              ))}
            </Stack>
          </Box>
        </Paper>

        {/* Results Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" fontWeight="600">
            {filteredHotels.length} Properties Found
          </Typography>
          <Button
            startIcon={<FilterList />}
            variant="outlined"
            size="small"
          >
            More Filters
          </Button>
        </Box>

        {/* Hotel Cards - Grid View */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {filteredHotels.map((hotel, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={hotel.id}>
                <Fade in timeout={300 + index * 50}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: 6
                      }
                    }}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <CardMedia
                        component="img"
                        height="200"
                        image={hotel.image}
                        alt={hotel.name}
                      />
                      <IconButton
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          bgcolor: 'rgba(255,255,255,0.9)',
                          '&:hover': { bgcolor: 'white' }
                        }}
                        onClick={() => handleToggleFav(hotel.id)}
                      >
                        {favorites.includes(hotel.id) ? (
                          <Favorite color="error" />
                        ) : (
                          <FavoriteBorder />
                        )}
                      </IconButton>
                      <Chip
                        icon={<Star sx={{ color: '#ffa726 !important' }} />}
                        label={hotel.rating}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                          bgcolor: 'rgba(255,255,255,0.95)',
                          fontWeight: 600
                        }}
                      />
                      {hotel.rating >= 4.5 && (
                        <Chip
                          icon={<Verified />}
                          label="Top Rated"
                          size="small"
                          color="success"
                          sx={{
                            position: 'absolute',
                            bottom: 8,
                            left: 8
                          }}
                        />
                      )}
                    </Box>
                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="h6" gutterBottom fontWeight="600" noWrap>
                        {hotel.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                        <LocationOn fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          {hotel.city}
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical'
                        }}
                      >
                        {hotel.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
                        {hotel.amenities.slice(0, 3).map(a => (
                          <Tooltip key={a} title={a}>
                            <Box
                              sx={{
                                p: 0.5,
                                bgcolor: 'action.hover',
                                borderRadius: 1,
                                display: 'flex'
                              }}
                            >
                              {amenityIcons[a]}
                            </Box>
                          </Tooltip>
                        ))}
                      </Box>
                      <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
                        >
                          Book
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Hotel Cards - List View */}
        {viewMode === 'list' && (
          <Stack spacing={2}>
            {filteredHotels.map((hotel, index) => (
              <Fade in timeout={300 + index * 50} key={hotel.id}>
                <Card
                  sx={{
                    display: 'flex',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    sx={{ width: 250 }}
                    image={hotel.image}
                    alt={hotel.name}
                  />
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Box>
                        <Typography variant="h5" fontWeight="600">
                          {hotel.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                          <LocationOn fontSize="small" color="action" />
                          <Typography variant="body2" color="text.secondary">
                            {hotel.city}
                          </Typography>
                          <Chip icon={<Star />} label={hotel.rating} size="small" />
                        </Box>
                      </Box>
                      <IconButton onClick={() => handleToggleFav(hotel.id)}>
                        {favorites.includes(hotel.id) ? (
                          <Favorite color="error" />
                        ) : (
                          <FavoriteBorder />
                        )}
                      </IconButton>
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {hotel.description}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      {hotel.amenities.map(a => (
                        <Chip key={a} icon={amenityIcons[a]} label={a} size="small" />
                      ))}
                    </Box>
                    <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="h4" color="primary" fontWeight="bold">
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
                        size="large"
                      >
                        View Details & Book
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  )
}
