import React from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Box, Typography, Divider, Chip
} from '@mui/material'
import {
  CheckCircle, Hotel, CalendarToday, Person, Payment
} from '@mui/icons-material'

export default function BookingConfirmation({ open, onClose, booking }) {
  if (!booking) return null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden'
        }
      }}
    >
      <Box
        sx={{
          bgcolor: 'success.main',
          color: 'white',
          p: 3,
          textAlign: 'center'
        }}
      >
        <CheckCircle sx={{ fontSize: 64, mb: 2 }} />
        <Typography variant="h5" fontWeight="bold">
          Booking Confirmed!
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
          Your reservation has been successfully confirmed
        </Typography>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="overline" color="text.secondary">
            Booking ID
          </Typography>
          <Typography variant="h6" fontWeight="600">
            #{booking.id}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Hotel color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Property
            </Typography>
            <Typography variant="body1" fontWeight="600">
              {booking.hotelName || booking.carName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {booking.city}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <CalendarToday color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Check-in / Check-out
            </Typography>
            <Typography variant="body1" fontWeight="600">
              {booking.checkIn} - {booking.checkOut}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Person color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Guests
            </Typography>
            <Typography variant="body1" fontWeight="600">
              {booking.adults} Adults, {booking.children} Children
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Payment color="primary" />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Payment Status
            </Typography>
            <Chip
              label={booking.paid ? 'Paid' : 'Pay at Property'}
              color={booking.paid ? 'success' : 'warning'}
              size="small"
              sx={{ mt: 0.5 }}
            />
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ bgcolor: 'primary.light', p: 2, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Base Price</Typography>
            <Typography variant="body2">₹{booking.basePrice || booking.price}</Typography>
          </Box>
          {booking.discount > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="success.main">
                Discount
              </Typography>
              <Typography variant="body2" color="success.main">
                -₹{booking.discount}
              </Typography>
            </Box>
          )}
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight="bold">
              Total Amount
            </Typography>
            <Typography variant="h6" fontWeight="bold" color="primary">
              ₹{booking.price || booking.total}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', borderRadius: 2 }}>
          <Typography variant="body2" color="info.dark">
            📧 A confirmation email has been sent to {booking.userEmail}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={onClose}
        >
          View My Bookings
        </Button>
      </DialogActions>
    </Dialog>
  )
}
