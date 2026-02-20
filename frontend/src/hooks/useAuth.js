'use client'

import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {useLoader} from "@/context/LoaderContext.js";

export const useAuth = () => {
  const {setLoading} = useLoader()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = Cookies.get('user')
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error("Failed to parse user data", error)
      }
    }
    setLoading(false)
  }, [])

  return { ...user }
}
