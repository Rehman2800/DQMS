'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Checkbox from '@mui/material/Checkbox'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'

// Component Imports
import Logo from '@components/layout/shared/Logo'
import Illustrations from '@components/Illustrations'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import { useImageVariant } from '@core/hooks/useImageVariant'
import axios from 'axios'
import { toast } from 'sonner'
import { useLoader } from '@/context/LoaderContext'

const Login = ({ mode }) => {

  const { setLoading } = useLoader();
  useEffect(() => {
    setLoading(false)
  }, [])


  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)

  // Vars
  const darkImg = '/images/pages/auth-v1-mask-dark.png'
  const lightImg = '/images/pages/auth-v1-mask-light.png'

  // Hooks
  const router = useRouter()
  const authBackground = useImageVariant(mode, lightImg, darkImg)
  const handleClickShowPassword = () => setIsPasswordShown(show => !show)


  const [loggedUser, setLoggedUser] = useState()
  const [token, setToken] = useState()


  const [userData, setUserData] = useState()
  const handleOnChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });

    setErrMsg({
      ...errMsg,
      [e.target.name]: null
    });
  }

  const [errMsg, setErrMsg] = useState();
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_USER_ENDPOINT}/login`, userData, { withCredentials: true })
      console.log(res)
      if (res.data.status === true) {
        toast.success('Login Successful')
      }

      setLoggedUser(res.data.user)
      setToken(res.data.token)

    } catch (error) {
      console.error(error)
      setErrMsg(error?.response?.data?.errors);
      toast.error(error?.response?.data?.message || "Server error: Please try again later")
    }
  }

  useEffect(() => {
    console.log(errMsg)
  }, [errMsg]);


  useEffect(() => {
    console.log('Logged User: ', loggedUser)


    if (loggedUser) {
      Cookies.set('user', JSON.stringify(loggedUser), { expires: 1 });
    } else {
      Cookies.remove('user');
    }

    if (token) {
      Cookies.set('token', token, { expires: 1 });
    } else {
      Cookies.remove('token')
    }


    if (loggedUser?.is_employee == false) {
      setLoading(true)
      router.push('/')
    } else {
      if (loggedUser?.employees?.role === 'admin') {
        setLoading(true)
        router.push('/admin')
      } else if (loggedUser?.employees?.role === 'manager') {
        setLoading(true)
        router.push('/manager')
      } else if (loggedUser?.employees?.role === 'service_agent') {
        setLoading(true)
        router.push('/service-agent')
      }
    }
  }, [loggedUser])

  return (
    <div className="flex flex-col justify-center items-center min-bs-[100dvh] relative p-6">
      <Card className="flex flex-col sm:is-[450px]">
        <CardContent className="p-6 sm:!p-12">

          <div className="flex justify-center items-center gap-3">
            <div className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <i className="ri-stack-line text-indigo-600 text-4xl" />
              <span className="font-bold text-gray-800 text-2xl">DQMS</span>
            </div>
          </div>

          <div className="mt-20 flex flex-col gap-5">
            <form noValidate autoComplete="off" onSubmit={handleSubmit} className="flex flex-col gap-5">
              <TextField autoFocus error={Boolean(errMsg?.email)} helperText={errMsg?.email || ''} fullWidth name={'email'} onChange={handleOnChange} label="Email" />
              <TextField
                error={Boolean(errMsg?.password)}
                helperText={errMsg?.password || ''}
                name={'password'}
                onChange={handleOnChange}
                fullWidth
                label="Password"
                id="outlined-adornment-password"
                type={isPasswordShown ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        edge="end"
                        onClick={handleClickShowPassword}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
              <div className="flex justify-between items-center gap-x-3 gap-y-1 flex-wrap">
                {/*<FormControlLabel control={<Checkbox />} label="Remember me" />*/}
                <Typography className="text-end" color="primary" component={Link} href="/forgot-password" onClick={()=>setLoading(true)}>
                  Forgot password?
                </Typography>
              </div>
              <Button fullWidth variant="contained" type="submit">
                Log In
              </Button>
              <div className="flex justify-center items-center flex-wrap gap-2">
                <Typography>New on our platform?</Typography>
                <Typography component={Link} href="/register" onClick={()=>setLoading(true)} color="primary">
                  Create an account
                </Typography>
              </div>
            </form>
          </div>
        </CardContent>
      </Card>
      <Illustrations maskImg={{ src: authBackground }} />
    </div>
  )
}

export default Login


