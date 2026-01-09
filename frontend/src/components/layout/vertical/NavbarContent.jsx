'use client'

// Next Imports
import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useState} from 'react'

// MUI Imports
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Tooltip from '@mui/material/Tooltip'
import {Button} from '@mui/material'

// Third-party Imports
import classnames from 'classnames'
import Cookies from 'js-cookie'
import {Bell} from 'lucide-react'

// Component Imports
import NavToggle from './NavToggle'
import UserDropdown from '@components/layout/shared/UserDropdown'
import {useLoader} from '@/context/LoaderContext'
import {useAuth} from "@/hooks/useAuth.js";

const NavbarContent = () => {
  const navigate = useRouter()
  const {setLoading} = useLoader();
  const pathname = usePathname();

  // 1. State for user and hydration check
  const user = useAuth();
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [user.id]);

  return (
    <nav
      className={classnames(
        'w-full flex items-center justify-between gap-6 py-3 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-50 px-4 sm:px-6'
      )}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Brand / Logo */}
        <i className="ri-stack-line text-indigo-600 text-2xl"/>
        <span className="font-semibold text-gray-800 text-lg hidden sm:block">DQMS</span>
      </div>

      <div className="flex items-center gap-4">
        <ul className="hidden md:flex list-none font-bold text-lg gap-8">
          {
            user?.is_employee ?
              null : (
                <>
                  <div
                    onClick={() => {
                      if (pathname !== '/') {
                        setLoading(true);
                      }
                      navigate.push('/');
                    }}
                  >
                    <li className={`cursor-pointer hover:text-indigo-600 transition-colors ${pathname === '/' ? 'text-indigo-500': null}`}>
                      Home
                    </li>
                  </div>
                  <div
                    onClick={() => {
                      if (pathname !== '/user/my-tokens') {
                        setLoading(true);
                      }
                      navigate.push('/user/my-tokens')
                    }}>
                    <li className={`cursor-pointer hover:text-indigo-600 transition-colors ${pathname === '/user/my-tokens' ? 'text-indigo-500': null}`}>
                      My Tokens
                    </li>
                  </div>
                  <div
                    onClick={() => {
                      if (pathname !== '/user/book-token') {
                        setLoading(true);
                      }
                      navigate.push('/user/book-token')
                    }}>
                    <li className={`cursor-pointer hover:text-indigo-600 transition-colors ${pathname === '/user/book-token' ? 'text-indigo-500': null}`}>
                      Book Token
                    </li>
                  </div>
                </>
              )
          }

        </ul>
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
              <Bell size={22}/>
            </Badge>
          </IconButton>
        </Tooltip>

        {/* 3. CRITICAL FIX: Only render User logic after mounting.
            This prevents the server/client mismatch (Hydration Error).
        */}
        <div className="flex items-center min-w-[100px] justify-end">
          {!isMounted ? (
            // Optional: A small placeholder so the layout doesn't jump
            <div className="h-9 w-24 bg-gray-100 animate-pulse rounded-md"/>
          ) : user ? (
            <UserDropdown user={user}/>
          ) : (
            <Button
              variant="outlined"
              size="small"
              onClick={() => {
                setLoading(true)
                navigate.push('/login')
              }}
              sx={{textTransform: 'none', borderRadius: '8px'}}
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
