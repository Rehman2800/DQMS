'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// Next Imports
import { useRouter } from 'next/navigation'

// MUI Imports
import { styled } from '@mui/material/styles'
import Badge from '@mui/material/Badge'
import Avatar from '@mui/material/Avatar'
import Popper from '@mui/material/Popper'
import Fade from '@mui/material/Fade'
import Paper from '@mui/material/Paper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import MenuList from '@mui/material/MenuList'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import axios from 'axios'
import { toast } from 'sonner'
import axiosAuth from '@/lib/axios.js'
import Cookies from 'js-cookie'
import { useLoader } from '@/context/LoaderContext'

// Styled component for badge content
const BadgeContentSpan = styled('span')({
  width: 8,
  height: 8,
  borderRadius: '50%',
  cursor: 'pointer',
  backgroundColor: 'var(--mui-palette-success-main)',
  boxShadow: '0 0 0 2px var(--mui-palette-background-paper)'
})

const UserDropdown = () => {

  const { setLoading } = useLoader();
  const [user, setUser] = useState();
  useEffect(() => {
    setLoading(false)
    const userCookie = Cookies.get('user');
    try {
      setUser(JSON.parse(userCookie));
    } catch (e) {
      console.log(e)
    }
  }, []);


  // States
  const [open, setOpen] = useState(false)

  // Refs
  const anchorRef = useRef(null)

  // Hooks
  const router = useRouter()

  const handleDropdownOpen = () => {
    !open ? setOpen(true) : setOpen(false)
  }

  const handleLogout = async () => {
    try {
      const res = await axiosAuth.post('/logout')
      console.log("Response logout: ", res);
      if (res.data.status === true) {
        toast.success('Logged out successfully')
        Cookies.remove('user')
        Cookies.remove('token')
        setLoading(true)
        router.push('/login')
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleDropdownClose = (event, url) => {

    if (anchorRef.current && anchorRef.current.contains(event?.target)) {
      return
    }

    setOpen(false)
  }

  return (
    <>
      <Badge
        ref={anchorRef}
        overlap="circular"
        badgeContent={<BadgeContentSpan onClick={handleDropdownOpen} />}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        className="mis-2"
      >
        <Avatar
          ref={anchorRef}
          alt="John Doe"
          src="/images/avatars/1.png"
          onClick={handleDropdownOpen}
          className="cursor-pointer bs-[38px] is-[38px]"
        />
      </Badge>
      <Popper
        open={open}
        transition
        disablePortal
        placement="bottom-end"
        anchorEl={anchorRef.current}
        className="min-is-[240px] !mbs-4 z-[1]"
      >
        {({ TransitionProps, placement }) => (
          <Fade
            {...TransitionProps}
            style={{
              transformOrigin: placement === 'bottom-end' ? 'right top' : 'left top'
            }}
          >
            <Paper className="shadow-lg">
              <ClickAwayListener onClickAway={e => handleDropdownClose(e)}>
                <MenuList>
                  <div className="flex items-center plb-2 pli-4 gap-2" tabIndex={-1}>
                    <Avatar alt="John Doe" src="/images/avatars/1.png" />
                    <div className="flex items-start flex-col">
                      <Typography className="font-medium" color="text.primary">
                        {user ? `${user?.first_name} ${user?.last_name}` : 'John Doe'}
                      </Typography>
                      <Typography variant="caption"> {user.is_employee ? user?.employee?.role : 'user'} </Typography>
                    </div>
                  </div>
                  <Divider className="mlb-1" />
                  <MenuItem className="gap-3" onClick={e => handleDropdownClose(e)}>
                    <i className="ri-user-3-line" />
                    <Typography color="text.primary">My Profile</Typography>
                  </MenuItem>
                  <MenuItem className="gap-3" onClick={e => handleDropdownClose(e)}>
                    <i className="ri-settings-4-line" />
                    <Typography color="text.primary">Change Password</Typography>
                  </MenuItem>

                  <div className="flex items-center plb-2 pli-4">
                    <Button
                      fullWidth
                      variant="contained"
                      color="error"
                      size="small"
                      endIcon={<i className="ri-logout-box-r-line" />}
                      onClick={(e) => {
                        handleDropdownClose(e)
                        handleLogout()
                      }}
                      sx={{ '& .MuiButton-endIcon': { marginInlineStart: 1.5 } }}
                    >
                      Logout
                    </Button>
                  </div>
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Fade>
        )}
      </Popper>
    </>
  )
}

export default UserDropdown
