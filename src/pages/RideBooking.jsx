import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Container, Box, Paper, Typography, Grid, Card, CardContent,
  TextField, Button, Chip, Avatar, Divider, IconButton,
  Dialog, DialogTitle, DialogContent, Stepper, Step, StepLabel,
  List, ListItem, ListItemText, ListItemAvatar, Slider, Switch,
  FormControlLabel, Autocomplete, InputAdornment, Alert
} from '@mui/material'
import {
  LocationOn, MyLocation, SwapVert, Schedule, Person,
  Payment, LocalOffer, Star, Phone, Close,
  Navigation, AccessTime, AttachMoney, Group, Nature
} from '@mui/icons-material'
import { VEHICLE_TYPES, PROMO_CODES } from '../lib/rideData'
import { calculateRidePrice, applyPromoCode, calculateSplitPayment, estimateETA, calculateCarbonFootprint } from '../lib/pricingEngine'
import { useAuth } from '../contexts/AuthContext'
import { useNotification } from '../contexts/NotificationContext'
import MapView from '../components/MapView'

const steps = ['Select Ride', 'Confirm Details', 'Payment']

export default function RideBooking() {
  const { user } = useAuth()
  const { showSuccess, showError } = useNotification()
  const navigate = useNavigate()
  
  const [activeStep, setActiveStep] = useState(0)
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [pickupCoords, setPickupCoords] = useState(null)
  const [dropoffCoords, setDropoffCoords] = useState(null)
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [scheduleTime, setScheduleTime] = useState(null)
  const [passengers, setPassengers] = useState(1)
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null)
  const [splitPayment, setSplitPayment] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(false)
  const [rideDetails, setRideDetails] = useState(null)
  
  // Simulated values
  const distance = 12.5 // km
  const duration = 25 // minutes
  const demand = 'normal'
  
  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle)
    const pricing = calculateRidePrice({
      vehicleType: vehicle,
      distance,
      duration,
      demand
    })
    setRideDetails({ ...pricing, vehicle })
  }
  
  const handleApplyPromo = () => {
    const promo = PROMO_CODES.find(p => p.code === promoCode.toUpperCase())
    if (!promo) {
      showError('Invalid promo code')
      return
    }
    
    if (promo.vehicleType && promo.vehicleType !== selectedVehicle?.id) {
      showError(`This promo is only valid for ${promo.vehicleType} rides`)
      return
    }
    
    const result = applyPromoCode(rideDetails.total, promo)
    if (result.error) {
      showError(result.error)
      return
    }
    
    setAppliedPromo({ ...promo, ...result })
    showSuccess(`Promo applied! You saved ₹${result.discount}`)
  }
  
  const handleBookRide = () => {
    if (!user) {
      navigate('/login')
      return
    }
    
    const booking = {
      id: Date.now(),
      userId: user.id,
      pickup,
      dropoff,
      vehicle: selectedVehicle,
      distance,
      duration,
      price: appliedPromo ? appliedPromo.finalPrice : rideDetails.total,
      originalPrice: rideDetails.total,
      discount: appliedPromo?.discount || 0,
      promoCode: appliedPromo?.code,
      passengers,
      paymentMethod,
      splitPayment,
      scheduleTime,
      status: 'searching',
      createdAt: new Date().toISOString()
    }
    
    // Save booking (in real app, send to backend)
    localStorage.setItem('currentRide', JSON.stringify(booking))
    
    showSuccess('Searching for nearby drivers...')
    setTimeout(() => {
      navigate('/ride-tracking')
    }, 2000)
  }
  
  const carbonFootprint = selectedVehicle ? calculateCarbonFootprint(distance, selectedVehicle.id) : null
  const eta = estimateETA(distance, 'normal')
  
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Grid container spacing={3}>
        {/* Left Panel - Booking Form */}
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Book Your Ride
            </Typography>
            
            <Stepper activeStep={activeStep} sx={{ my: 3 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            
            {activeStep === 0 && (
              <Box>
                {/* Location Inputs */}
                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    placeholder="Pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <MyLocation color="primary" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton size="small">
                            <LocationOn />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                    sx={{ mb: 2 }}
                  />
                  
                  <IconButton
                    sx={{
                      position: 'absolute',
                      right: 40,
                      mt: -8,
                      bgcolor: 'background.paper',
                      boxShadow: 2
                    }}
                    size="small"
                  >
                    <SwapVert />
                  </IconButton>
                  
                  <TextField
                    fullWidth
                    placeholder="Drop-off location"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOn color="error" />
                        </InputAdornment>
                      )
                    }}
                  />
                </Box>
                
                {/* Schedule Ride */}
                <Box sx={{ mb: 3 }}>
                  <FormControlLabel
                    control={<Switch />}
                    label="Schedule for later"
                  />
                  {scheduleTime && (
                    <TextField
                      fullWidth
                      type="datetime-local"
                      sx={{ mt: 1 }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Schedule />
                          </InputAdornment>
                        )
                      }}
                    />
                  )}
                </Box>
                
                {/* Passengers */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" gutterBottom>
                    Number of passengers: {passengers}
                  </Typography>
                  <Slider
                    value={passengers}
                    onChange={(e, v) => setPassengers(v)}
                    min={1}
                    max={6}
                    marks
                    valueLabelDisplay="auto"
                  />
                </Box>
                
                {/* Vehicle Selection */}
                <Typography variant="h6" gutterBottom fontWeight="600">
                  Choose Vehicle Type
                </Typography>
                <Box sx={{ maxHeight: 400, overflowY: 'auto' }}>
                  {VEHICLE_TYPES.map((vehicle) => {
                    const pricing = calculateRidePrice({ vehicleType: vehicle, distance, duration, demand })
                    return (
                      <Card
                        key={vehicle.id}
                        onClick={() => handleSelectVehicle(vehicle)}
                        sx={{
                          mb: 2,
                          cursor: 'pointer',
                          border: 2,
                          borderColor: selectedVehicle?.id === vehicle.id ? 'primary.main' : 'transparent',
                          transition: 'all 0.2s',
                          '&:hover': {
                            borderColor: 'primary.light',
                            transform: 'translateY(-2px)',
                            boxShadow: 3
                          }
                        }}
                      >
                        <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ fontSize: 40 }}>{vehicle.icon}</Box>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="h6" fontWeight="600">
                              {vehicle.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {vehicle.description}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                              {vehicle.features.slice(0, 3).map((feature) => (
                                <Chip key={feature} label={feature} size="small" />
                              ))}
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                              <Person fontSize="small" />
                              <Typography variant="caption">{vehicle.capacity} seats</Typography>
                              <AccessTime fontSize="small" sx={{ ml: 1 }} />
                              <Typography variant="caption">{eta} mins</Typography>
                            </Box>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="h5" fontWeight="bold" color="primary">
                              ₹{pricing.total}
                            </Typography>
                            {pricing.surgeMultiplier > 1 && (
                              <Chip
                                label={`${pricing.surgeMultiplier}x`}
                                size="small"
                                color="warning"
                                sx={{ mt: 0.5 }}
                              />
                            )}
                          </Box>
                        </CardContent>
                      </Card>
                    )
                  })}
                </Box>
                
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={!selectedVehicle}
                  onClick={() => setActiveStep(1)}
                  sx={{ mt: 2 }}
                >
                  Continue
                </Button>
              </Box>
            )}
            
            {activeStep === 1 && rideDetails && (
              <Box>
                {/* Ride Summary */}
                <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Ride Summary
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box sx={{ fontSize: 40 }}>{selectedVehicle.icon}</Box>
                    <Box>
                      <Typography variant="h6">{selectedVehicle.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {distance} km • {eta} mins
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Base Fare</Typography>
                    <Typography>₹{rideDetails.basePrice}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Distance ({distance} km)</Typography>
                    <Typography>₹{rideDetails.distancePrice}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Time ({duration} mins)</Typography>
                    <Typography>₹{rideDetails.timePrice}</Typography>
                  </Box>
                  {rideDetails.surgeAmount > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography color="warning.main">
                        Surge ({rideDetails.surgeMultiplier}x)
                      </Typography>
                      <Typography color="warning.main">₹{rideDetails.surgeAmount}</Typography>
                    </Box>
                  )}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>GST</Typography>
                    <Typography>₹{rideDetails.gst}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Platform Fee</Typography>
                    <Typography>₹{rideDetails.platformFee}</Typography>
                  </Box>
                  
                  {appliedPromo && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography color="success.main">Promo Discount</Typography>
                      <Typography color="success.main">-₹{appliedPromo.discount}</Typography>
                    </Box>
                  )}
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6" fontWeight="bold">Total</Typography>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      ₹{appliedPromo ? appliedPromo.finalPrice : rideDetails.total}
                    </Typography>
                  </Box>
                </Paper>
                
                {/* Promo Code */}
                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocalOffer />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <Button onClick={handleApplyPromo}>Apply</Button>
                        </InputAdornment>
                      )
                    }}
                  />
                  {appliedPromo && (
                    <Alert severity="success" sx={{ mt: 1 }}>
                      {appliedPromo.description}
                    </Alert>
                  )}
                </Box>
                
                {/* Carbon Footprint */}
                {carbonFootprint && (
                  <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: carbonFootprint.isGreen ? 'success.light' : 'grey.100' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Eco color={carbonFootprint.isGreen ? 'success' : 'action'} />
                      <Typography variant="subtitle2" fontWeight="600">
                        Carbon Footprint
                      </Typography>
                    </Box>
                    <Typography variant="body2">
                      This ride will emit {carbonFootprint.co2Kg} kg of CO2
                    </Typography>
                    {carbonFootprint.isGreen && (
                      <Typography variant="body2" color="success.dark">
                        ✓ Zero emissions - Electric vehicle
                      </Typography>
                    )}
                  </Paper>
                )}
                
                {/* Split Payment */}
                <FormControlLabel
                  control={
                    <Switch
                      checked={splitPayment}
                      onChange={(e) => setSplitPayment(e.target.checked)}
                    />
                  }
                  label="Split payment with friends"
                />
                
                {splitPayment && (
                  <Box sx={{ mt: 2, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
                    <Typography variant="body2" gutterBottom>
                      Split between {passengers} people:
                    </Typography>
                    {calculateSplitPayment(appliedPromo ? appliedPromo.finalPrice : rideDetails.total, passengers).map((amount, i) => (
                      <Typography key={i} variant="body2">
                        Person {i + 1}: ₹{amount}
                      </Typography>
                    ))}
                  </Box>
                )}
                
                <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                  <Button
                    variant="outlined"
                    onClick={() => setActiveStep(0)}
                    sx={{ flex: 1 }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setActiveStep(2)}
                    sx={{ flex: 1 }}
                  >
                    Continue
                  </Button>
                </Box>
              </Box>
            )}
            
            {activeStep === 2 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Select Payment Method
                </Typography>
                
                <List>
                  {['cash', 'card', 'wallet', 'upi'].map((method) => (
                    <ListItem
                      key={method}
                      button
                      selected={paymentMethod === method}
                      onClick={() => setPaymentMethod(method)}
                      sx={{
                        border: 1,
                        borderColor: paymentMethod === method ? 'primary.main' : 'divider',
                        borderRadius: 1,
                        mb: 1
                      }}
                    >
                      <ListItemText
                        primary={method.toUpperCase()}
                        secondary={method === 'cash' ? 'Pay driver directly' : 'Digital payment'}
                      />
                      <Payment />
                    </ListItem>
                  ))}
                </List>
                
                <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                  <Button
                    variant="outlined"
                    onClick={() => setActiveStep(1)}
                    sx={{ flex: 1 }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleBookRide}
                    sx={{ flex: 1 }}
                  >
                    Confirm Booking
                  </Button>
                </Box>
              </Box>
            )}
          </Paper>
        </Grid>
        
        {/* Right Panel - Map */}
        <Grid item xs={12} md={7}>
          <Paper sx={{ height: '100%', minHeight: 600, overflow: 'hidden', borderRadius: 2 }}>
            <MapView
              items={[]}
              height="100%"
              center={[28.6139, 77.2090]}
              zoom={12}
            />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
