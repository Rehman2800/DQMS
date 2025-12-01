'use client'

// Next Imports
import Link from 'next/link'

// MUI Imports
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Tooltip from '@mui/material/Tooltip'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import NavToggle from './NavToggle'
import UserDropdown from '@components/layout/shared/UserDropdown'

import { Bell } from 'lucide-react'
import { Button } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const NavbarContent = () => {
  const navigate = useRouter()
  const [user, setUser] = useState()

  useEffect(() => {
    const userJson = localStorage.getItem('user')
    setUser(userJson && userJson !== 'undefined' ? JSON.parse(userJson) : null)
  }, [])

  return (
    <nav
      className={classnames(
        'w-full flex items-center justify-between gap-6 py-3 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-50 px-4 sm:px-6'
      )}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Nav Toggle */}
        <div className="block lg:hidden">
          <NavToggle />
        </div>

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

        {/* User Menu */}
        {
          user ? <UserDropdown user={user} /> : <Button onClick={() => navigate.push('/login')}>Login</Button>
        }

      </div>
    </nav>
  )
}

export default NavbarContent
