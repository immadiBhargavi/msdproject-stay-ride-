import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Container, Grid, Card, CardContent, CardMedia, Typography,
  Button, Rating, Box, TextField, InputAdornment, Chip,
  useTheme, Paper, Tabs, Tab, Divider, IconButton,
  Menu, MenuItem, Badge, Autocomplete, AppBar
  , Slider, FormGroup, FormControlLabel, Checkbox, Select, InputLabel, FormControl
} from '@mui/material'
import MapView from '../components/MapView'
import {
  Search as SearchIcon,
  LocationOn,
  Pool,
  Wifi,
  Restaurant,
  Spa,
  LocalParking,
  FlightTakeoff,
  DirectionsCar,
  Museum,
  PhotoCamera,
  BeachAccess,
  Store,
  Celebration,
  Hiking,
  LocalDining,
  KingBed,
  Add,
  Remove,
  CalendarMonth,
  Person,
  LocalHotel,
  Flight,
  CardTravel,
  LocalTaxi,
  AttractionsOutlined
} from '@mui/icons-material'
import Favorite from '@mui/icons-material/Favorite'
import FavoriteBorder from '@mui/icons-material/FavoriteBorder'

const CITIES = [
  {
    name: 'Hyderabad',
    distance: '249 km away',
    image: 'https://images.unsplash.com/photo-1588416936097-41850ab3d86d',
    category: 'Cultural Exploration',
    highlights: ['Charminar', 'Golconda Fort', 'Biryani']
  },
 {
  name: 'Chennai',
  distance: '363 km away',
  image: 'https://images.unsplash.com/photo-1593697821257-d34b12d5d4f9', // updated Chennai image
  category: 'Cultural Exploration',
  highlights: ['Marina Beach', 'Kapaleeshwarar Temple'],
},

  
  {
    name: 'Kolkata',
    distance: '1,083 km away',
    image: 'https://images.unsplash.com/photo-1558431382-27e303142255',
    category: 'Cultural Exploration',
    highlights: ['Victoria Memorial', 'Howrah Bridge']
  },
  {
    name: 'Goa',
    distance: '789 km away',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2',
    category: 'Beach Holidays',
    highlights: ['Calangute Beach', 'Fort Aguada']
  },
  
  
]

const TRENDING = [
  {
    name: 'New Delhi',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5',
    description: 'Experience the vibrant culture and historic monuments of India\'s capital'
  },
  {
    name: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2',
    description: 'The Silicon Valley of India with perfect weather and modern attractions'
  }
]

const CATEGORIES = [
  { label: 'Cultural Exploration', icon: <Museum /> },
  { label: 'Shopping & Markets', icon: <Store /> },
  { label: 'Festival Tourism', icon: <Celebration /> },
  { label: 'Adventure Travel', icon: <Hiking /> },
  { label: 'Gastronomic Tours', icon: <LocalDining /> },
  { label: 'Beach Holidays', icon: <BeachAccess /> },
  { label: 'Photography', icon: <PhotoCamera /> }
]

import SAMPLE from '../lib/sampleHotels'
import CARS from '../lib/sampleCars'
import { getFavorites, toggleFavorite } from '../lib/favorites'
import { useNavigate } from 'react-router-dom'

const amenityIcons = {
  pool: <Pool />,
  wifi: <Wifi />,
  restaurant: <Restaurant />,
  spa: <Spa />,
  parking: <LocalParking />
}

const POPULAR_LOCATIONS = [
  { city: 'Mumbai', country: 'India', airport: 'BOM' },
  { city: 'Delhi', country: 'India', airport: 'DEL' },
  { city: 'Bangalore', country: 'India', airport: 'BLR' },
  { city: 'Chennai', country: 'India', airport: 'MAA' },
  { city: 'Hyderabad', country: 'India', airport: 'HYD' },
  { city: 'Kolkata', country: 'India', airport: 'CCU' },
  { city: 'Goa', country: 'India', airport: 'GOI' },
  { city: 'Pune', country: 'India', airport: 'PNQ' }
]

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Cultural Exploration')
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' })
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 })
  const [anchorEl, setAnchorEl] = useState(null)
  const [locationInput, setLocationInput] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(null)
  const theme = useTheme()
  const navigate = useNavigate()

  const handleGuestsClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleGuestsClose = () => {
    setAnchorEl(null)
  }

  const updateGuests = (type, operation) => {
    const limits = {
      adults: { min: 1, max: 10 },
      children: { min: 0, max: 6 },
      rooms: { min: 1, max: 5 }
    }
    
    setGuests(prev => {
      const newValue = operation === 'add' ? prev[type] + 1 : prev[type] - 1
      if (newValue >= limits[type].min && newValue <= limits[type].max) {
        return { ...prev, [type]: newValue }
      }
      return prev
    })
  }

  const [favorites, setFavorites] = useState(() => getFavorites())
  const [focusedCoords, setFocusedCoords] = useState(null)
  const [priceRange, setPriceRange] = useState([50, 250])
  const [minRating, setMinRating] = useState(0)
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [foodOnly, setFoodOnly] = useState(false)

  const filteredHotels = SAMPLE.filter(h => {
    if(selectedLocation && selectedLocation.city && h.city.toLowerCase() !== selectedLocation.city.toLowerCase()) return false
    if(h.price < priceRange[0] || h.price > priceRange[1]) return false
    if(minRating && h.rating < minRating) return false
    if(foodOnly && !h.amenities.includes('restaurant')) return false
    if(selectedAmenities.length){
      for(const a of selectedAmenities) if(!h.amenities.includes(a)) return false
    }
    return true
  })

  const defaultCenter = [20.5937, 78.9629]
  const mapCenter = focusedCoords || ((selectedLocation && selectedLocation.city)
    ? (SAMPLE.find(h => h.city.toLowerCase() === selectedLocation.city.toLowerCase()) ? [SAMPLE.find(h => h.city.toLowerCase() === selectedLocation.city.toLowerCase()).lat, SAMPLE.find(h => h.city.toLowerCase() === selectedLocation.city.toLowerCase()).lng] : defaultCenter)
    : defaultCenter)

  const mapZoom = focusedCoords ? 12 : (selectedLocation ? 10 : 5)

  function handleToggleFav(id){
    const updated = toggleFavorite(id)
    setFavorites(updated)
  }

  function handleLocateHotel(hotel){
    if(hotel && hotel.lat && hotel.lng){
      setFocusedCoords([hotel.lat, hotel.lng])
      setSelectedLocation({ city: hotel.city })
    }
  }

  return (
    <Box sx={{ bgcolor: 'background.default' }}>
      {/* Navigation Tabs */}
      <AppBar position="static" color="inherit" elevation={0}>
        <Container maxWidth="xl">
          <Tabs value={0} aria-label="booking options">
            <Tab icon={<LocalHotel />} label="Stays" />
          </Tabs>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(to bottom, #003580, #00224f)',
          color: 'white',
          pt: 8,
          pb: 6
        }}
      >
        <Container maxWidth="xl">
          <Typography variant="h3" component="h1" sx={{ mb: 2, fontWeight: 'bold' }}>
            Find your next stay
          </Typography>
          <Typography variant="h6" sx={{ mb: 4 }}>
            Search low prices on hotels, homes and much more...
          </Typography>

          {/* Search Box */}
          <Paper sx={{ p: 2, borderRadius: 2, mb: 4 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={3}>
                <Autocomplete
                  open={searchOpen}
                  onOpen={() => setSearchOpen(true)}
                  onClose={() => setSearchOpen(false)}
                  inputValue={locationInput}
                  onInputChange={(event, newValue) => {
                    setLocationInput(newValue)
                  }}
                  onChange={(event, newValue) => {
                    // when user selects a location, store it to filter hotels and center map
                    setSelectedLocation(newValue)
                    if(newValue) setLocationInput(newValue.city)
                  }}
                  options={POPULAR_LOCATIONS}
                  getOptionLabel={(option) => option.city}
                  renderOption={(props, option) => (
                    <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocationOn color="action" fontSize="small" />
                      <Box>
                        <Typography variant="body1">
                          {option.city}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {option.country} ({option.airport})
                        </Typography>
                      </Box>
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      placeholder="Where are you going?"
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationOn />
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                  PopperProps={{
                    sx: {
                      '& .MuiAutocomplete-paper': {
                        bgcolor: 'background.paper',
                        boxShadow: 3,
                        borderRadius: 1,
                        mt: 1
                      }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  type="date"
                  label="Check-in"
                  value={dates.checkIn}
                  onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  type="date"
                  label="Check-out"
                  value={dates.checkOut}
                  onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  fullWidth
                  onClick={handleGuestsClick}
                  variant="outlined"
                  color="inherit"
                  startIcon={<Person />}
                >
                  {`${guests.adults} adults · ${guests.children} children · ${guests.rooms} room`}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleGuestsClose}
                >
                  <MenuItem>
                    <Box sx={{ width: 300, p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography>Adults</Typography>
                        <Box>
                          <IconButton onClick={() => updateGuests('adults', 'subtract')}><Remove /></IconButton>
                          <Typography component="span" sx={{ mx: 2 }}>{guests.adults}</Typography>
                          <IconButton onClick={() => updateGuests('adults', 'add')}><Add /></IconButton>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography>Children</Typography>
                        <Box>
                          <IconButton onClick={() => updateGuests('children', 'subtract')}><Remove /></IconButton>
                          <Typography component="span" sx={{ mx: 2 }}>{guests.children}</Typography>
                          <IconButton onClick={() => updateGuests('children', 'add')}><Add /></IconButton>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography>Rooms</Typography>
                        <Box>
                          <IconButton onClick={() => updateGuests('rooms', 'subtract')}><Remove /></IconButton>
                          <Typography component="span" sx={{ mx: 2 }}>{guests.rooms}</Typography>
                          <IconButton onClick={() => updateGuests('rooms', 'add')}><Add /></IconButton>
                        </Box>
                      </Box>
                    </Box>
                  </MenuItem>
                </Menu>
              </Grid>
              <Grid item xs={12} md={1}>
                <Button fullWidth variant="contained" color="primary" size="large">
                  Search
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Offers Section */}
        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          Offers
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Promotions, deals and special offers for you
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 3,
                backgroundImage: 'linear-gradient(to right, #003580, #006FBF)',
                color: 'white',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <Typography variant="h5" gutterBottom>
                  Save at least 15% this Singles Day
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Celebrate with deals on stays worldwide
                </Typography>
              </div>
              <Button
                variant="contained"
                sx={{ alignSelf: 'flex-start', bgcolor: 'white', color: 'primary.main' }}
              >
                Explore deals
              </Button>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 3,
                backgroundImage: 'linear-gradient(to right, #E4A853, #F6C478)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <Typography variant="h5" gutterBottom>
                  Late Escape Deals
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Squeeze out the last bit of sun with at least 15% off
                </Typography>
              </div>
              <Button
                variant="contained"
                sx={{ alignSelf: 'flex-start' }}
              >
                Find deals
              </Button>
            </Paper>
          </Grid>
        </Grid>

        {/* Quick Trip Planner */}
        <Typography variant="h5" gutterBottom>
          Quick and easy trip planner
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Pick a vibe and explore the top destinations in India
        </Typography>
        
        <Box sx={{ mb: 4 }}>
          <Tabs
            value={CATEGORIES.findIndex(c => c.label === selectedCategory)}
            onChange={(e, v) => setSelectedCategory(CATEGORIES[v].label)}
            variant="scrollable"
            scrollButtons="auto"
          >
            {CATEGORIES.map((category, index) => (
              <Tab
                key={category.label}
                icon={category.icon}
                label={category.label}
                sx={{
                  minHeight: 'auto',
                  p: 2,
                  mr: 2,
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 2,
                  '&.Mui-selected': {
                    color: 'primary.main',
                    bgcolor: 'action.hover'
                  }
                }}
              />
            ))}
          </Tabs>
        </Box>

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {CITIES.map((city) => (
            <Grid item key={city.name} xs={12} sm={6} md={4} lg={2}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6,
                    '& .MuiCardMedia-root': {
                      transform: 'scale(1.1)'
                    }
                  }
                }}
              >
                <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={city.image}
                    alt={city.name}
                    sx={{
                      transition: 'transform 0.3s',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                      p: 2,
                      color: 'white'
                    }}
                  >
                    <Typography variant="h6" gutterBottom>
                      {city.name}
                    </Typography>
                    <Typography variant="body2">
                      {city.distance}
                    </Typography>
                  </Box>
                </Box>
                <CardContent>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 1 }}>
                    {city.highlights.map((highlight) => (
                      <Chip
                        key={highlight}
                        label={highlight}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: '0.75rem',
                          height: 24
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Trending Destinations */}
        <Typography variant="h5" gutterBottom>
          Trending destinations
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Most popular choices for travellers from India
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {TRENDING.map((destination) => (
            <Grid item key={destination.name} xs={12} md={6}>
              <Card>
                <CardMedia
                  component="img"
                  height="300"
                  image={destination.image}
                  alt={destination.name}
                />
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    {destination.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {destination.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Featured Properties */}
        <Typography variant="h5" gutterBottom>
          Homes guests love
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Explore properties on the map or browse cards below.</Typography>

        {/* Filters */}
        <Card sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2">Price range (₹)</Typography>
              <Slider value={priceRange} onChange={(e, v)=>setPriceRange(v)} min={20} max={500} valueLabelDisplay="auto" />
            </Grid>
            <Grid item xs={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Min rating</InputLabel>
                <Select value={minRating} label="Min rating" onChange={e=>setMinRating(Number(e.target.value))}>
                  <MenuItem value={0}>Any</MenuItem>
                  <MenuItem value={3}>3+</MenuItem>
                  <MenuItem value={4}>4+</MenuItem>
                  <MenuItem value={4.5}>4.5+</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6} md={3}>
              <FormGroup row>
                <FormControlLabel control={<Checkbox checked={selectedAmenities.includes('pool')} onChange={(e)=>setSelectedAmenities(prev=> e.target.checked? [...prev,'pool'] : prev.filter(x=>x!=='pool'))} />} label="Pool" />
                <FormControlLabel control={<Checkbox checked={selectedAmenities.includes('wifi')} onChange={(e)=>setSelectedAmenities(prev=> e.target.checked? [...prev,'wifi'] : prev.filter(x=>x!=='wifi'))} />} label="WiFi" />
                <FormControlLabel control={<Checkbox checked={selectedAmenities.includes('spa')} onChange={(e)=>setSelectedAmenities(prev=> e.target.checked? [...prev,'spa'] : prev.filter(x=>x!=='spa'))} />} label="Spa" />
              </FormGroup>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControlLabel control={<Checkbox checked={foodOnly} onChange={(e)=>setFoodOnly(e.target.checked)} />} label="Food / Restaurant only" />
            </Grid>
          </Grid>
        </Card>
        <Grid container spacing={3}>
          {filteredHotels.map(hotel => (
            <Grid item key={hotel.id} xs={12} md={6} lg={4}>
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s',
                  position: 'relative',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.shadows[4]
                  }
                }}
              >
                <Box sx={{ position: 'relative', cursor: 'pointer' }} onClick={() => handleLocateHotel(hotel)}>
                  <CardMedia
                    component="img"
                    height="250"
                    image={hotel.image}
                    alt={hotel.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <IconButton
                    aria-label="favorite"
                    onClick={(e) => { e.stopPropagation(); handleToggleFav(hotel.id) }}
                    sx={{ position: 'absolute', right: 8, top: 8, bgcolor: 'rgba(255,255,255,0.9)' }}
                  >
                    {favorites.includes(hotel.id) ? <Favorite color="error" /> : <FavoriteBorder />}
                  </IconButton>
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6">
                    {hotel.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationOn sx={{ color: 'text.secondary', mr: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      {hotel.city}
                    </Typography>
                  </Box>
                  <Rating value={hotel.rating} precision={0.5} readOnly sx={{ mb: 1 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {hotel.description}
                  </Typography>
                  <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" color="primary">
                      ₹{hotel.price}
                      <Typography component="span" variant="body2" color="text.secondary">
                        /night
                      </Typography>
                    </Typography>
                    <Button
                      component={Link}
                      to={`/hotel/${hotel.id}`}
                      variant="contained"
                      color="primary"
                    >
                      View Details
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Map View */}
        <Box sx={{ mt: 6, mb: 6 }}>
          <Typography variant="h5" gutterBottom>Map view</Typography>
          <Card>
              <MapView items={filteredHotels} height={500} center={mapCenter} zoom={mapZoom} />
          </Card>
        </Box>

        {/* Email Subscription */}
        <Box
          sx={{
            bgcolor: '#003580',
            color: 'white',
            py: 6,
            mt: 8,
            borderRadius: 2,
            textAlign: 'center'
          }}
        >
          <Typography variant="h4" gutterBottom>
            Save time, save money!
          </Typography>
          <Typography variant="subtitle1" sx={{ mb: 3 }}>
            Sign up and we'll send the best deals to you
          </Typography>
          <Box
            component="form"
            sx={{
              display: 'flex',
              gap: 1,
              maxWidth: 500,
              mx: 'auto',
              px: 2
            }}
          >
            <TextField
              fullWidth
              placeholder="Your email address"
              variant="outlined"
              sx={{
                bgcolor: 'white',
                borderRadius: 1,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { border: 'none' }
                }
              }}
            />
            <Button
              variant="contained"
              sx={{
                bgcolor: '#006FBF',
                '&:hover': { bgcolor: '#0057A3' }
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Box>

        {/* Car Rentals section (quick preview on Home) */}
        <Box sx={{ mt: 8, mb: 6 }}>
          <Typography variant="h5" gutterBottom>
            Car rentals near you
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Quick car rental options — book on the go or browse all cars
          </Typography>
          <Grid container spacing={3} sx={{ mb: 2 }}>
            {CARS.slice(0, 3).map(car => (
              <Grid item xs={12} md={4} key={car.id}>
                <Card sx={{ display: 'flex', alignItems: 'center' }}>
                  <CardMedia component="img" image={car.img} alt={car.name} sx={{ width: 140, height: 100, objectFit: 'cover' }} />
                  <CardContent sx={{ flex: 1 }}>
                    <Typography variant="subtitle1">{car.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{car.company} • {car.city}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                      <Typography variant="h6">₹{car.pricePerDay}/day</Typography>
                      <Button variant="contained" onClick={() => navigate('/cars')}>Book</Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Button variant="outlined" onClick={() => navigate('/cars')}>See all cars</Button>
        </Box>

        {/* Property Categories */}
        <Box sx={{ mt: 8, mb: 6 }}>
          <Typography variant="h5" gutterBottom>
            Browse by property type
          </Typography>
          <Grid container spacing={3}>
            {[
              { type: 'Hotels', icon: <LocalHotel />, count: 856942 },
              { type: 'Apartments', icon: <KingBed />, count: 124123 },
              { type: 'Resorts', icon: <BeachAccess />, count: 32145 },
              { type: 'Villas', icon: <Store />, count: 12456 }
            ].map((item) => (
              <Grid item xs={6} md={3} key={item.type}>
                <Card
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    p: 2,
                    cursor: 'pointer',
                    transition: '0.3s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4
                    }
                  }}
                >
                  <Box
                    sx={{
                      mr: 2,
                      bgcolor: 'primary.main',
                      color: 'white',
                      p: 1,
                      borderRadius: 1
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {item.type}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.count.toLocaleString()} properties
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Popular Facilities */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h5" gutterBottom>
            Popular Facilities
          </Typography>
          <Grid container spacing={1}>
            {[
              { icon: <Wifi />, label: 'Free WiFi' },
              { icon: <Pool />, label: 'Swimming Pool' },
              { icon: <LocalParking />, label: 'Parking' },
              { icon: <Restaurant />, label: 'Restaurant' },
              { icon: <Spa />, label: 'Spa' },
              { icon: <LocalDining />, label: 'Room Service' }
            ].map((facility) => (
              <Grid item key={facility.label}>
                <Chip
                  icon={facility.icon}
                  label={facility.label}
                  sx={{
                    m: 0.5,
                    '&:hover': {
                      bgcolor: 'primary.light',
                      color: 'white'
                    }
                  }}
                  onClick={() => {}}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Download App Banner */}
        <Paper
          sx={{
            position: 'fixed',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            maxWidth: 400,
            boxShadow: 3,
            bgcolor: '#F5F5F5'
          }}
        >
          <Box
            component="img"
            src="https://r-xx.bstatic.com/data/mobile_app/2034542/429c1e1179c94c6293039bfdb38c6b7c4d3f9e18.png"
            alt="App"
            sx={{ width: 50, height: 50 }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" fontWeight="bold">
              Download our mobile app
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Get exclusive deals on the go
            </Typography>
          </Box>
          <IconButton
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              color: 'text.secondary'
            }}
          >
            <Add sx={{ transform: 'rotate(45deg)' }} />
          </IconButton>
        </Paper>
      </Container>
    </Box>
  )
}
