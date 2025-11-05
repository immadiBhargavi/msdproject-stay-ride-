import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hb_user')) || null
    } catch {
      return null
    }
  })
  const navigate = useNavigate()

  useEffect(()=>{
    if(user) localStorage.setItem('hb_user', JSON.stringify(user))
    else localStorage.removeItem('hb_user')
  },[user])

  const login = async ({ email, role = 'user', phone } = {}) => {
    // stubbed login: accept any email; role can be 'user' or 'admin'
    const u = { email, name: email.split('@')[0], id: Date.now(), role: role === 'admin' || email === 'admin@hotel.com' ? 'admin' : 'user', phone: phone || '' }
    setUser(u)
    return u
  }

  const logout = () => {
    setUser(null)
    navigate('/login')
  }

  const register = async ({ email, role = 'user', phone } = {}) => {
    // stubbed register: store role optionally (admin only by explicit flag/email)
    return login({ email, role, phone })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}

export default AuthContext
