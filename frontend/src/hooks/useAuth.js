'use client'

import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'

export const useAuth = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = Cookies.get('user')

    if (userData) {
      try {

        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
      } catch (error) {
        console.error("Failed to parse user data", error)
      }
    }

    setLoading(false)
  }, [])

  return {
    user,
    userId: user?.id || null
  }
}
