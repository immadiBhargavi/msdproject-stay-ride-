import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  Stepper,
  Step,
  StepLabel
} from '@mui/material'
import {
  Email,
  Person,
  Visibility,
  VisibilityOff,
  Phone,
  Google,
  Facebook
} from '@mui/icons-material'

const steps = ['Account Details', 'Personal Information', 'Verification']

export default function Register(){
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { register, loginWithGoogle, loginWithFacebook, loading } = useAuth()
  const navigate = useNavigate()

  const handleChange = (prop) => (event) => {
    setFormData({ ...formData, [prop]: event.target.value })
  }

  const handleNext = () => {
    setActiveStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setActiveStep((prev) => prev - 1)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    try {
      setError('')
      await register({ email: formData.email, phone: formData.phone })
      navigate('/')
    } catch (err) {
      setError('Failed to create account')
    }
  }

  const handleGoogleRegister = async () => {
    try {
      setError('')
      await loginWithGoogle()
      navigate('/')
    } catch (err) {
      setError('Failed to register with Google.')
    }
  }

  const handleFacebookRegister = async () => {
    try {
      setError('')
      await loginWithFacebook()
      navigate('/')
    } catch (err) {
      setError('Failed to register with Facebook.')
    }
  }

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <TextField
              fullWidth
              label="Email Address"
              variant="outlined"
              margin="normal"
              required
              value={formData.email}
              onChange={handleChange('email')}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              margin="normal"
              required
              value={formData.password}
              onChange={handleChange('password')}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              margin="normal"
              required
              value={formData.confirmPassword}
              onChange={handleChange('confirmPassword')}
            />
          </>
        )
      case 1:
        return (
          <>
            <TextField
              fullWidth
              label="First Name"
              variant="outlined"
              margin="normal"
              required
              value={formData.firstName}
              onChange={handleChange('firstName')}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Last Name"
              variant="outlined"
              margin="normal"
              required
              value={formData.lastName}
              onChange={handleChange('lastName')}
            />
            <TextField
              fullWidth
              label="Phone Number"
              variant="outlined"
              margin="normal"
              required
              value={formData.phone}
              onChange={handleChange('phone')}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </>
        )
      case 2:
        return (
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h6" gutterBottom>
              Verify Your Email
            </Typography>
            <Typography color="text.secondary" paragraph>
              Please check your email for a verification link
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={submit}
            >
              Complete Registration
            </Button>
          </Box>
        )
      default:
        return 'Unknown step'
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper 
        elevation={3}
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'linear-gradient(to right bottom, #ffffff, #fafafa)'
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom fontWeight="500">
          Create Account
        </Typography>
        
        <Stepper activeStep={activeStep} alternativeLabel sx={{ width: '100%', mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" sx={{ width: '100%' }}>
          {getStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={activeStep === steps.length - 1 ? submit : handleNext}
              disabled={loading}
            >
              {loading ? 'Processing...' : (activeStep === steps.length - 1 ? 'Finish' : 'Next')}
            </Button>
          </Box>

          {activeStep === 0 && (
            <>
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <Typography color="primary">
                    Already have an account? Sign in
                  </Typography>
                </Link>
              </Box>

              <Divider sx={{ my: 3 }}>
                <Typography color="text.secondary" variant="body2">
                  OR REGISTER WITH
                </Typography>
              </Divider>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Google />}
                  onClick={handleGoogleRegister}
                  disabled={loading}
                  sx={{
                    borderColor: '#db4437',
                    color: '#db4437',
                    '&:hover': {
                      borderColor: '#c33327',
                      backgroundColor: 'rgba(219, 68, 55, 0.04)'
                    }
                  }}
                >
                  Google
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Facebook />}
                  onClick={handleFacebookRegister}
                  disabled={loading}
                  sx={{
                    borderColor: '#4267B2',
                    color: '#4267B2',
                    '&:hover': {
                      borderColor: '#385898',
                      backgroundColor: 'rgba(66, 103, 178, 0.04)'
                    }
                  }}
                >
                  Facebook
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Paper>
    </Container>
  )
}
