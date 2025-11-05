import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material'
import createAppTheme from '../theme'

const KEY = 'hb_theme_mode'
const ThemeContext = createContext({ mode: 'light', toggleMode: () => {} })

export function ThemeProvider({ children }){
  const [mode, setMode] = useState(() => {
    try{ return localStorage.getItem(KEY) || 'light' }catch{return 'light'}
  })

  useEffect(() => {
    try{ localStorage.setItem(KEY, mode) }catch{}
  }, [mode])

  const theme = useMemo(() => createAppTheme(mode), [mode])

  const value = useMemo(() => ({ mode, toggleMode: () => setMode(m => m === 'light' ? 'dark' : 'light') }), [mode])

  return (
    <ThemeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  )
}

export function useThemeMode(){
  return useContext(ThemeContext)
}

export default ThemeContext
