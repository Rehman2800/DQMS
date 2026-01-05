'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

// MUI Imports
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Tooltip from '@mui/material/Tooltip'

// Lucide Icons
import { Bell, Menu, X } from 'lucide-react'

// Custom Components
import UserDropdown from '@components/layout/shared/UserDropdown.jsx'
import { Button } from '@mui/material'
import Cookies from 'js-cookie'

const Navbar = () => {

  const [user, setUser] = useState()
  useEffect(() => {
    const userCookie = Cookies.get('user')
    setUser(userCookie ? JSON.parse(userCookie) : null)
  }, [])

  console.log(user)

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-screen sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-full mx-auto flex items-center justify-between px-6 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Logo / Brand */}
          <Link
            href="/public"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <i className="ri-stack-line text-indigo-600 text-2xl" />
            <span className="font-bold text-gray-800 text-lg">DQMS</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex list-none font-bold text-lg gap-8">
          <Link href="/public">
            <li className="cursor-pointer hover:text-indigo-600 transition-colors">
              Home
            </li>
          </Link>
          <Link href="/user/my-tokens">
            <li className="cursor-pointer hover:text-indigo-600 transition-colors">
              My Tokens
            </li>
          </Link>
          <Link href="/user/book-token">
            <li className="cursor-pointer hover:text-indigo-600 transition-colors">
              Book Token
            </li>
          </Link>
        </ul>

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
          <div className="mr-2">
            {user ? <UserDropdown /> : <Link href={'/login'}><Button>Login</Button></Link>}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-indigo-600 transition-all duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-sm">
          <ul className="flex flex-col items-start px-6 py-4 gap-3 font-semibold text-gray-700">
            <Link href="/public" onClick={() => setMenuOpen(false)}>
              <li className="hover:text-indigo-600 transition-colors">Home</li>
            </Link>
            <Link href="/user/my-tokens" onClick={() => setMenuOpen(false)}>
              <li className="hover:text-indigo-600 transition-colors">My Tokens</li>
            </Link>
            <Link href="/user/book-token" onClick={() => setMenuOpen(false)}>
              <li className="hover:text-indigo-600 transition-colors">Book Token</li>
            </Link>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar
