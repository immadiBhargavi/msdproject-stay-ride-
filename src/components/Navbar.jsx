import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useThemeMode } from '../contexts/ThemeContext'
import { useLanguage } from '../contexts/LanguageContext'
import { 
  AppBar, Toolbar, Typography, Button, IconButton, Menu, MenuItem,
  Avatar, Box, Container, useTheme, useMediaQuery
} from '@mui/material'
import {
  Menu as MenuIcon,
  AccountCircle,
  HomeOutlined,
  BookOnline,
  AdminPanelSettings,
  LoginOutlined,
  LogoutOutlined
} from '@mui/icons-material'

export default function Navbar(){
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [anchorEl, setAnchorEl] = useState(null)

  const handleMenu = (event) => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const handleLogout = () => {
    handleClose()
    logout()
  }

  const menuItems = [
    { label: 'Home', icon: <HomeOutlined />, path: '/' },
    { label: 'My Bookings', icon: <BookOnline />, path: '/my-bookings' },
    ...(user?.email === 'admin@hotel.com' ? [
      { label: 'Admin', icon: <AdminPanelSettings />, path: '/admin' }
    ] : [])
  ]

  const { mode, toggleMode } = useThemeMode()
  const { lang, setLang } = useLanguage()

  return (
    <AppBar position="sticky" color="default" elevation={2} sx={{ bgcolor: mode === 'dark' ? 'background.paper' : 'white' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              color: 'primary.main',
              fontWeight: 700,
              letterSpacing: '.1rem',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            HotelBook
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                size="large"
                edge="end"
                aria-label="menu"
                onClick={handleMenu}
                color="primary"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                keepMounted
              >
                {menuItems.map((item) => (
                  <MenuItem 
                    key={item.path} 
                    onClick={() => { handleClose(); navigate(item.path); }}
                    sx={{ gap: 1 }}
                  >
                    {item.icon}
                    {item.label}
                  </MenuItem>
                ))}
                <MenuItem onClick={user ? handleLogout : () => navigate('/login')} sx={{ gap: 1 }}>
                  {user ? <LogoutOutlined /> : <LoginOutlined />}
                  {user ? 'Logout' : 'Login'}
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              {menuItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  color="inherit"
                >
                  {item.label}
                </Button>
              ))}
              {user ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Avatar 
                    src={user.avatar} 
                    sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}
                  >
                    {user.email[0].toUpperCase()}
                  </Avatar>
                  <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' } }}>
                    {user.name || user.email.split('@')[0]}
                  </Typography>
                  <Button
                    onClick={handleLogout}
                    color="primary"
                    startIcon={<LogoutOutlined />}
                  >
                    Logout
                  </Button>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    component={Link}
                    to="/login"
                    variant="outlined"
                    color="primary"
                    startIcon={<LoginOutlined />}
                  >
                    Login
                  </Button>
                  <Button
                    component={Link}
                    to="/register"
                    variant="contained"
                    color="primary"
                  >
                    Register
                  </Button>
                </Box>
              )}
              {/* Theme toggle and language selector */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 1 }}>
                <Button onClick={toggleMode} size="small">{mode === 'dark' ? 'Light' : 'Dark'}</Button>
                <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ padding: 6, borderRadius: 6 }}>
                  <option value="en">EN</option>
                  <option value="hi">HI</option>
                </select>
              </Box>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  )
}
