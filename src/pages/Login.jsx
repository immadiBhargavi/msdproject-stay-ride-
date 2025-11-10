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
  useTheme
} from '@mui/material'
import {
  Email,
  Visibility,
  VisibilityOff,
  Google,
  Facebook
} from '@mui/icons-material'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { login, loginWithGoogle, loginWithFacebook, loading } = useAuth()
  const navigate = useNavigate()
  const theme = useTheme()

  const submit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      await login({ email })
      navigate('/')
    } catch (err) {
      setError('Failed to log in. Please check your credentials.')
    }
  }

  const handleGoogleLogin = async () => {
    try {
      setError('')
      await loginWithGoogle()
      navigate('/')
    } catch (err) {
      setError('Failed to log in with Google.')
    }
  }

  const handleFacebookLogin = async () => {
    try {
      setError('')
      await loginWithFacebook()
      navigate('/')
    } catch (err) {
      setError('Failed to log in with Facebook.')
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
          Welcome Back
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Sign in to continue to HotelBook
        </Typography>

        {error && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={submit} sx={{ width: '100%' }}>
          <TextField
            fullWidth
            label="Email Address"
            variant="outlined"
            margin="normal"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <Typography color="primary">Create an account</Typography>
            </Link>
            <Link to="/forgot-password" style={{ textDecoration: 'none' }}>
              <Typography color="primary">Forgot password?</Typography>
            </Link>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Typography color="text.secondary" variant="body2">
              OR CONTINUE WITH
            </Typography>
          </Divider>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Google />}
              onClick={handleGoogleLogin}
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
              onClick={handleFacebookLogin}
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
        </Box>
      </Paper>
    </Container>
  )
}
