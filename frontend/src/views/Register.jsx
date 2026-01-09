'use client'

// React Imports
import {useEffect, useState} from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import {
  Card,
  CardContent,
  Typography,
  TextField,
  IconButton,
  InputAdornment,
  Checkbox,
  Button,
  FormControlLabel,
  Divider,
  MenuItem,
  Grid
} from '@mui/material'

// Component Imports
import Illustrations from '@components/Illustrations'
import Logo from '@components/layout/shared/Logo'

// Hook Imports
import {useImageVariant} from '@core/hooks/useImageVariant'

// Location & Phone Inputs
import {
  CitySelect,
  CountrySelect,
  StateSelect
} from 'react-country-state-city'
import 'react-country-state-city/dist/react-country-state-city.css'

import {PhoneInput} from 'react-international-phone'
import 'react-international-phone/style.css'
import axios from 'axios'
import {useRouter} from 'next/navigation'
import {toast} from 'sonner'
import {useLoader} from '@/context/LoaderContext.js'
import Cookies from 'js-cookie'
import {useAuth} from "@/hooks/useAuth.js";

const Register = ({mode}) => {
  const navigate = useRouter()
  const {setLoading} = useLoader();

  const authUser = useAuth();
  const [isAdmin, setAdmin] = useState(false);

  useEffect(() => {
    if (authUser?.employees?.role === 'admin') {
      setAdmin(true)
    }
  }, [authUser]);


  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
    date_of_birth: '',
    gender: '',
    address: '',
    is_employee: isAdmin ? true : false
  });

  const [country, setCountry] = useState(null)
  const [currentState, setCurrentState] = useState(null)
  const [currentCity, setCurrentCity] = useState(null)
  const [phone_number, setPhone] = useState('')

  // Vars
  const darkImg = '/images/pages/auth-v1-mask-dark.png'
  const lightImg = '/images/pages/auth-v1-mask-light.png'

  // Hooks
  const authBackground = useImageVariant(mode, lightImg, darkImg)
  const handleClickShowPassword = () => setIsPasswordShown(show => !show)


  const handleChange = (e) => (
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    }),
      setErrMsg({
        ...errMsg,
        [e.target.name]: null
      })
  )

  const [errMsg, setErrMsg] = useState({})
  const [user, setUser] = useState()
  const [token, setToken] = useState()

  const handleSubmit = async e => {
    e.preventDefault()

    const location = `${currentCity?.name || ''}, ${currentState?.name || ''}, ${country?.name || ''}`

    const finalPayload = {
      ...formData,
      ...(location && {'location': location}),
      ...(phone_number && {'phone_number': phone_number})
    }

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_USER_ENDPOINT}/user`, finalPayload)
      console.log(res)

      if (res.data.status === true) {
        toast.success(res.data.message)
        setUser(res.data.user)
        setToken(res.data.token)
        setLoading(true)

        if (isAdmin)
          navigate.push(`/admin/forms/add-employee/${res.data.user.id}`)
      } else {
        navigate.push('/')
      }

    } catch (error) {
      console.log(error)
      const backendErrors = error?.response?.data?.errors || {}
      setErrMsg(prev => ({...prev, ...backendErrors}))
    } finally {
      const locationErrs = {}

      if (!country) locationErrs.country = 'Country is required'
      if (!currentState) locationErrs.state = 'State is required'
      if (!currentCity) locationErrs.city = 'City is required'

      setErrMsg(prev => ({...prev, ...locationErrs}))
    }
  }


  useEffect(() => {
    if (!isAdmin && user && token) {
      Cookies.set('user', JSON.stringify(user), { expires: 1 })
      Cookies.set('token', token, { expires: 1 })
    }
  }, [user, token, isAdmin])


  return (
    <div className="flex flex-col justify-center items-center w-full min-bs-[100dvh] relative p-4 sm:p-6">
      <Card className="flex flex-col w-full sm:w-[600px]">
        <CardContent className="p-6 sm:p-10">

          <div className="flex justify-center items-center gap-3">
            <div className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <i className="ri-stack-line text-indigo-600 text-4xl"/>
              <span className="font-bold text-gray-800 text-2xl">DQMS</span>
            </div>
          </div>

          <Typography variant="h5" align="center" gutterBottom className={'text-2xl my-5'}>
            Sign up
          </Typography>

          <form noValidate autoComplete="off" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              {/* First & Last Name */}
              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.first_name)}
                  helperText={errMsg?.first_name}
                  fullWidth
                  label="First Name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.last_name)}
                  helperText={errMsg?.last_name}
                  fullWidth
                  label="Last Name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Email */}
              <Grid item xs={12} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.email)}
                  helperText={errMsg?.email}
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Password Fields */}
              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.password)}
                  helperText={errMsg?.password}
                  fullWidth
                  label="Password"
                  name="password"
                  type={isPasswordShown ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          edge="end"
                          onClick={handleClickShowPassword}
                          onMouseDown={e => e.preventDefault()}
                        >
                          <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'}/>
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="password_confirmation"
                  type={isPasswordShown ? 'text' : 'password'}
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Date of Birth & Gender */}
              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.date_of_birth)}
                  helperText={errMsg?.date_of_birth}
                  fullWidth
                  label="Date of Birth"
                  name="date_of_birth"
                  type="date"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  required
                  InputLabelProps={{shrink: true}}
                />
              </Grid>

              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.gender)}
                  helperText={errMsg?.gender}
                  select
                  fullWidth
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </TextField>
              </Grid>

              {/* Location Selects */}
              <Grid item xs={12} sm={6} className={'my-3'}>
                <CountrySelect
                  onChange={(_country) => {
                    setCountry(_country)
                    setErrMsg({
                      ...errMsg,
                      country: null
                    })
                  }}
                  placeHolder="Select Country"
                />
                {errMsg?.country && (
                  <Typography color="error" variant="caption" sx={{ml: 1}}>
                    {errMsg.country}
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12} sm={6} className={'my-3'}>
                <StateSelect
                  countryid={country?.id}
                  onChange={(_state) => {
                    setCurrentState(_state)
                    setErrMsg({
                      ...errMsg,
                      state: null
                    })
                  }}
                  placeHolder="Select State"
                />
                {errMsg?.state && (
                  <Typography color="error" variant="caption" sx={{ml: 1}}>
                    {errMsg.state}
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12} className={'my-3'}>
                <CitySelect
                  countryid={country?.id}
                  stateid={currentState?.id}
                  onChange={(_city) => {
                    setCurrentCity(_city)
                    setErrMsg({
                      ...errMsg,
                      city: null
                    })
                  }}
                  placeHolder="Select City"
                />
                {errMsg?.city && (
                  <Typography color="error" variant="caption" sx={{ml: 1}}>
                    {errMsg.city}
                  </Typography>
                )}
              </Grid>

              {/* Phone */}
              <Grid item xs={12} className={'my-3'}>
                <PhoneInput
                  name={'phone_number'}
                  defaultCountry="pk"
                  value={phone_number}
                  onChange={(phoneValue) => {
                    setPhone(phoneValue)
                    setErrMsg({
                      ...errMsg,
                      phone_number: null
                    })
                  }}
                  placeholder="Enter phone number"
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: '1px solid #c4c4c4'
                  }}
                />
                {errMsg?.phone_number && (
                  <Typography color="error" variant="caption" sx={{ml: 1}}>
                    {errMsg.phone_number}
                  </Typography>
                )}
              </Grid>

              {/* Address */}
              <Grid item xs={12} className={'my-3'}>
                <TextField
                  error={Boolean(errMsg?.address)}
                  helperText={errMsg?.address}
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  multiline
                  rows={2}
                  required
                  className={'mb-4'}
                />
              </Grid>
            </Grid>

            {/* Agreement */}
            {/*<FormControlLabel*/}
            {/*  control={<Checkbox/>}*/}
            {/*  label={*/}
            {/*    <>*/}
            {/*      I agree to{' '}*/}
            {/*      <Link className="text-primary" href="/" onClick={e => e.preventDefault()}>*/}
            {/*        privacy policy & terms*/}
            {/*      </Link>*/}
            {/*    </>*/}
            {/*  }*/}
            {/*  sx={{mt: 2}}*/}
            {/*/>*/}

            {/* Submit Button */}
            <Button fullWidth variant="contained" type="submit" sx={{mt: 2}}>
              Sign Up
            </Button>

            {/* Links */}
            <Typography align="center" sx={{mt: 2}}>
              Already have an account?{' '}
              <Link href="/login" className="text-primary">
                Sign in instead
              </Link>
            </Typography>
          </form>
        </CardContent>
      </Card>

      <Illustrations maskImg={{src: authBackground}}/>
    </div>
  )
}

export default Register;
