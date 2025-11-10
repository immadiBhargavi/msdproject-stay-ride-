import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInWithGoogle, signInWithFacebook } from '../lib/socialAuth'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hb_user')) || null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{
    if(user) localStorage.setItem('hb_user', JSON.stringify(user))
    else localStorage.removeItem('hb_user')
  },[user])

  const login = async ({ email, role = 'user', phone } = {}) => {
    setLoading(true)
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))
      const u = { 
        email, 
        name: email.split('@')[0], 
        id: Date.now(), 
        role: role === 'admin' || email === 'admin@hotel.com' ? 'admin' : 'user', 
        phone: phone || '',
        avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=random`
      }
      setUser(u)
      return u
    } finally {
      setLoading(false)
    }
  }

  const loginWithGoogle = async () => {
    setLoading(true)
    try {
      const googleUser = await signInWithGoogle()
      setUser(googleUser)
      return googleUser
    } catch (error) {
      console.error('Google login failed:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const loginWithFacebook = async () => {
    setLoading(true)
    try {
      const fbUser = await signInWithFacebook()
      setUser(fbUser)
      return fbUser
    } catch (error) {
      console.error('Facebook login failed:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    navigate('/login')
  }

  const register = async ({ email, role = 'user', phone } = {}) => {
    return login({ email, role, phone })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loginWithGoogle, loginWithFacebook, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}

export default AuthContext
