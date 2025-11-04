'use client'

// React Imports
import { useState } from 'react'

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
import { useImageVariant } from '@core/hooks/useImageVariant'

// Location & Phone Inputs
import {
  CitySelect,
  CountrySelect,
  StateSelect
} from 'react-country-state-city'
import 'react-country-state-city/dist/react-country-state-city.css'

import { PhoneInput } from 'react-international-phone'
import 'react-international-phone/style.css'

const Register = ({ mode }) => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm_password: '',
    date_of_birth: '',
    gender: '',
    address: ''
  })
  const [country, setCountry] = useState(null)
  const [currentState, setCurrentState] = useState(null)
  const [currentCity, setCurrentCity] = useState(null)
  const [phone, setPhone] = useState('')

  // Vars
  const darkImg = '/images/pages/auth-v1-mask-dark.png'
  const lightImg = '/images/pages/auth-v1-mask-light.png'

  // Hooks
  const authBackground = useImageVariant(mode, lightImg, darkImg)
  const handleClickShowPassword = () => setIsPasswordShown(show => !show)
  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    const location = `${currentCity?.name || ''}, ${currentState?.name || ''}, ${country?.name || ''}`
    console.log({ ...formData, phone, location })
    alert('Form submitted! (Connect to Laravel API)')
  }

  return (
    <div className="flex flex-col justify-center items-center w-full min-bs-[100dvh] relative p-4 sm:p-6">
      <Card className="flex flex-col w-full sm:w-[600px]">
        <CardContent className="p-6 sm:p-10">

          <div className="flex justify-center items-center gap-3">
            <div className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <i className="ri-stack-line text-indigo-600 text-4xl" />
              <span className="font-bold text-gray-800 text-2xl">DQMS</span>
            </div>
          </div>

          <Typography variant="h5" align="center" gutterBottom className={'text-2xl my-5'}>
            Sign up
          </Typography>

          <form noValidate autoComplete="off" onSubmit={handleSubmit}>
            <Grid container spacing={2} >
              {/* First & Last Name */}
              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  fullWidth
                  label="First Name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}   className={'my-3'}>
                <TextField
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
                          <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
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
                  name="confirm_password"
                  type={isPasswordShown ? 'text' : 'password'}
                  value={formData.confirm_password}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Date of Birth & Gender */}
              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
                  fullWidth
                  label="Date of Birth"
                  name="date_of_birth"
                  type="date"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  required
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6} className={'my-3'}>
                <TextField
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
                  onChange={_country => setCountry(_country)}
                  placeHolder="Select Country"
                />
              </Grid>

              <Grid item xs={12} sm={6} className={'my-3'}>
                <StateSelect
                  countryid={country?.id}
                  onChange={_state => setCurrentState(_state)}
                  placeHolder="Select State"
                />
              </Grid>

              <Grid item xs={12} className={'my-3'}>
                <CitySelect
                  countryid={country?.id}
                  stateid={currentState?.id}
                  onChange={_city => setCurrentCity(_city)}
                  placeHolder="Select City"
                />
              </Grid>

              {/* Phone */}
              <Grid item xs={12} className={'my-3'}>
                <PhoneInput
                  defaultCountry="pk"
                  value={phone}
                  onChange={setPhone}
                  placeholder="Enter phone number"
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: '1px solid #c4c4c4'
                  }}
                />
              </Grid>

              {/* Address */}
              <Grid item xs={12} className={'my-3'}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  multiline
                  rows={2}
                  required
                />
              </Grid>
            </Grid>

            {/* Agreement */}
            <FormControlLabel
              control={<Checkbox />}
              label={
                <>
                  I agree to{' '}
                  <Link className="text-primary" href="/" onClick={e => e.preventDefault()}>
                    privacy policy & terms
                  </Link>
                </>
              }
              sx={{ mt: 2 }}
            />

            {/* Submit Button */}
            <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>
              Sign Up
            </Button>

            {/* Links */}
            <Typography align="center" sx={{ mt: 2 }}>
              Already have an account?{' '}
              <Link href="/login" className="text-primary">
                Sign in instead
              </Link>
            </Typography>

            <Divider sx={{ my: 3 }}>Or</Divider>

            <div className="flex justify-center items-center gap-3">
              <IconButton size="small" className="text-facebook">
                <i className="ri-facebook-fill" />
              </IconButton>
              <IconButton size="small" className="text-twitter">
                <i className="ri-twitter-fill" />
              </IconButton>
              <IconButton size="small" className="text-github">
                <i className="ri-github-fill" />
              </IconButton>
              <IconButton size="small" className="text-googlePlus">
                <i className="ri-google-fill" />
              </IconButton>
            </div>
          </form>
        </CardContent>
      </Card>

      <Illustrations maskImg={{ src: authBackground }} />
    </div>
  )
}

export default Register
