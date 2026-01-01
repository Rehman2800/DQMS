'use client'

// Next Imports
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

// MUI Imports
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Tooltip from '@mui/material/Tooltip'
import { Button } from '@mui/material'

// Third-party Imports
import classnames from 'classnames'
import Cookies from 'js-cookie'
import { Bell } from 'lucide-react'

// Component Imports
import NavToggle from './NavToggle'
import UserDropdown from '@components/layout/shared/UserDropdown'
import { useLoader } from '@/context/LoaderContext'

const NavbarContent = () => {
  const navigate = useRouter()
  const { setLoading } = useLoader();

  // 1. State for user and hydration check
  const [user, setUser] = useState(null)
  const [isMounted, setIsMounted] = useState(false)

  // 2. Handle hydration and cookie reading in useEffect
  useEffect(() => {
    setIsMounted(true)
    const userCookie = Cookies.get('user')

    if (userCookie) {
      try {
        // Use decodeURIComponent if your cookie is URL-encoded
        const decodedCookie = decodeURIComponent(userCookie)
        setUser(JSON.parse(decodedCookie))
      } catch (e) {
        console.error("Error parsing user cookie:", e)
        setUser(null)
      }
    }
  }, [])

  return (
    <nav
      className={classnames(
        'w-full flex items-center justify-between gap-6 py-3 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-50 px-4 sm:px-6'
      )}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Brand / Logo */}
        <i className="ri-stack-line text-indigo-600 text-2xl" />
        <span className="font-semibold text-gray-800 text-lg hidden sm:block">DQMS</span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-4">

        {/* Notifications */}
        <Tooltip title="Notifications" arrow>
          <IconButton
            className="text-gray-600 hover:text-indigo-600 transition-all duration-200"
            size="large"
          >
            <Badge color="error" variant="dot" overlap="circular">
              <Bell size={22} />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* 3. CRITICAL FIX: Only render User logic after mounting.
            This prevents the server/client mismatch (Hydration Error).
        */}
        <div className="flex items-center min-w-[100px] justify-end">
          {!isMounted ? (
            // Optional: A small placeholder so the layout doesn't jump
            <div className="h-9 w-24 bg-gray-100 animate-pulse rounded-md" />
          ) : user ? (
            <UserDropdown user={user} />
          ) : (
            <Button
              variant="outlined"
              size="small"
              onClick={() => navigate.push('/login')}
              sx={{ textTransform: 'none', borderRadius: '8px' }}
            >
              Login
            </Button>
          )}
        </div>

      </div>
    </nav>
  )
}

export default NavbarContent
