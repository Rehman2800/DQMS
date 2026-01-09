'use client'

import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'

export const useAuth = () => {
  const [user, setUser] = useState(null)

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

  }, [])

  return {
    ...user,
    userId: user?.id || null
  }
}
