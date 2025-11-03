'use client'

import Link from 'next/link'
import { useState } from 'react'

// MUI Imports
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Tooltip from '@mui/material/Tooltip'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Avatar from '@mui/material/Avatar'

// Lucide Icons
import { Bell, Sun, Moon } from 'lucide-react'

// Optional Components
import NavSearch from '@components/layout/shared/search/index.jsx'

// Navbar Component
const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleUserMenu = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <nav className="w-screen sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-full mx-auto flex items-center justify-between px-6 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Logo / Brand */}
          <Link href="/public" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <i className="ri-stack-line text-indigo-600 text-2xl" />
            <span className="font-bold text-gray-800 text-lg hidden sm:block">DQMS</span>
          </Link>

          <ul className={'flex list-none font-bold ml-20 text-xl'}>
            <li className={'ml-5 cursor-pointer'}>Home</li>
            <li className={'ml-5 cursor-pointer'}>My Tokens</li>
            <li className={'ml-5 cursor-pointer'}>Book Token</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Notifications */}
          <Tooltip title="Notifications" arrow>
            <IconButton className="text-gray-600 hover:text-indigo-600 transition-all duration-200">
              <Badge color="error" variant="dot" overlap="circular">
                <Bell size={22} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* User Menu */}
          <IconButton onClick={handleUserMenu} size="small" className="ml-2">
            <Avatar alt="User" src="/avatar.png" />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>Settings</MenuItem>
            <MenuItem onClick={handleClose}>Logout</MenuItem>
          </Menu>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
