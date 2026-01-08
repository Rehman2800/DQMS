'use client'

import {useEffect, useState} from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import {Button, TextField, Checkbox, FormControlLabel, Box} from '@mui/material'
import {Building2, MapPin} from 'lucide-react'
import MapDialog from '@/app/(dashboard)/admin/dialog/MapDialog.jsx'
import axios from 'axios'
import {toast} from 'sonner'
import {useRouter} from 'next/navigation'
import {useLoader} from '@/context/LoaderContext.js'
import axiosAuth from "@/lib/axios.js";

export default function CardUser() {

  const {setLoading} = useLoader()
  const [allTimeActive, setAllTimeActive] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  const [branchPosition, setBranchPosition] = useState([33.5204, 74.3587])
  const router = useRouter()

  const [newBranchCode, setNewBranchCode] = useState()
  useEffect(() => {
    const getNewBranchCode = async () => {
      try {
        setLoading(true)
        const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/new/branch-code`)
        setNewBranchCode(res.data.branchCode)
      } catch (e) {
        console.log(e)
      } finally {
        setLoading(false)
      }
    }

    getNewBranchCode()
  }, [])


  const [branchData, setBranchData] = useState({
    code: '',
    name: '',
    email: '',
    phone_number: '',
    city: '',
    all_time_active: false,
    opening_time: '',
    closing_time: '',
    latitude: null,
    longitude: null,
    address: ''
  })

  useEffect(() => {
    if (newBranchCode) {
      setBranchData((prev) => ({
        ...prev,
        code: newBranchCode
      }))
    }
  }, [newBranchCode]);

  const [backendError, setBackendError] = useState({
    code: '',
    name: '',
    email: '',
    phone_number: '',
    city: '',
    opening_time: '',
    closing_time: '',
    address: '',
    location: ''
  })

  const handleAllTimeActive = (e) => {
    const checked = e.target.checked
    setAllTimeActive(checked)
    setBranchData(prevData => ({
      ...prevData,
      all_time_active: checked
    }))
  }

  const handleOnChange = (e) => {
    setBranchData({
      ...branchData,
      [e.target.name]: e.target.value
    })
    setBackendError({
      ...backendError,
      [e.target.name]: null
    })
  }

  useEffect(() => {
    console.log("Backend Errors", backendError)
  }, [])

  const handleOpenDialog = () => setOpenDialog(!openDialog)

  const handleOnSubmit = async (e) => {
    e.preventDefault()

    if (branchData.all_time_active) {
      delete branchData.opening_time
      delete branchData.closing_time
    }

    try {
      const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/branch`, branchData)
      console.log("Response", res)
      if (res.data.status === true) {
        toast.success('Branch created successfully')
        setLoading(true)
        router.push('/admin/dashboard/branch')
      }


    } catch (error) {

      const field = error.response.data.errors
      setBackendError({
        code: field.code?.[0] ?? null,
        name: field.name?.[0] ?? null,
        email: field.email?.[0] ?? null,
        phone_number: field.phone_number?.[0] ?? null,
        city: field.city?.[0] ?? null,
        opening_time: field.opening_time?.[0] ?? null,
        closing_time: field.closing_time?.[0] ?? null,
        address: field.address?.[0] ?? null,
        location: field.latitude?.[0] ?? null
      })

      toast.error('Error creating branch')
      console.error(error)
    }
  }

  return (
    <div className="flex justify-center mt-8">
      <Card className="w-[900px] shadow-2xl rounded-2xl border border-blue-200">
        {/* === Header Section === */}
        <div
          className="h-48 bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 flex items-center justify-center px-8 rounded-t-2xl shadow-md">
          <span className="p-3 mr-3 bg-white rounded-xl shadow-lg">
            <Building2 size={35} className="text-blue-700"/>
          </span>
          <h1 className="text-white text-3xl font-semibold tracking-wide">Add Branch</h1>
        </div>

        {/* === Form Section === */}
        <CardContent className="relative p-8 bg-gradient-to-br from-blue-50 via-white to-sky-50">
          <form onSubmit={handleOnSubmit}>

            {/* Branch Code + Name */}
            <Box className="p-4 mb-5 bg-blue-50 border border-blue-100 rounded-xl flex items-center">
              <Building2 size={32} className="text-blue-600 mr-4"/>
              <div>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-tighter">Branch Code</p>
                <p className="text-lg font-bold text-blue-800">{newBranchCode}</p>
              </div>
            </Box>
            <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
              <TextField
                fullWidth
                type="text"
                name="name"
                onChange={handleOnChange}
                label="Branch Name"
                placeholder="e.g. Defence Branch"
                error={backendError.name}
                helperText={backendError.name || ''}
              />


              {/* Email + Phone */}

              <TextField
                fullWidth
                type="email"
                name="email"
                onChange={handleOnChange}
                label="Email"
                placeholder="e.g. branch@email.com"
                error={backendError.email}
                helperText={backendError.email || ''}
              />
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
              <TextField
                fullWidth
                type="text"
                name="phone_number"
                onChange={handleOnChange}
                label="Phone Number"
                placeholder="e.g. +92 300 1234567"
                error={backendError.phone_number}
                helperText={backendError.phone_number || ''}
              />


              {/* City */}

              <TextField
                fullWidth
                type="text"
                name="city"
                onChange={handleOnChange}
                label="City"
                placeholder="Enter city name..."
                error={backendError.city}
                helperText={backendError.city || ''}
              />
            </div>

            {/* All Time Active */}
            <div
              className="flex flex-col md:flex-row justify-between gap-5 mb-5 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
              <FormControlLabel
                control={
                  <Checkbox
                    onChange={handleAllTimeActive}
                    name="all_time_active"
                    sx={{
                      color: '#1e40af',
                      '&.Mui-checked': {color: '#1e40af'}
                    }}
                  />
                }
                label={<span className="text-blue-800 font-medium">Open 24/7</span>}
              />
            </div>

            {/* Opening & Closing Time */}
            {!allTimeActive && (
              <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
                <TextField
                  fullWidth
                  type="time"
                  name={'opening_time'}
                  onChange={handleOnChange}
                  label="Opening Time"
                  InputLabelProps={{shrink: true}}
                  error={backendError.opening_time}
                  helperText={backendError.opening_time || ''}
                />
                <TextField
                  fullWidth
                  type="time"
                  name="closing_time"
                  onChange={handleOnChange}
                  label="Closing Time"
                  InputLabelProps={{shrink: true}}
                  error={backendError.closing_time}
                  helperText={backendError.closing_time || ''}
                />
              </div>
            )}

            {/* Address */}
            <div className="flex flex-col mb-5">
              <TextField
                fullWidth
                multiline
                minRows={2}
                onChange={handleOnChange}
                name={'address'}
                label="Address"
                placeholder="Enter full branch address..."
                variant="outlined"
                error={backendError.address}
                helperText={backendError.address || ''}
              />
            </div>

            {/* Map */}
            <div className="mb-5">
              <h2 className="text-xl font-semibold mb-2 flex items-center gap-2 text-blue-700">
                <MapPin size={22}/> Branch Location
              </h2>
              <Button
                variant="contained"
                onClick={handleOpenDialog}
                startIcon={<MapPin size={20}/>}
                sx={{
                  background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                  color: '#fff',
                  fontWeight: 600,
                  textTransform: 'none',
                  borderRadius: '12px',
                  px: 3,
                  py: 1.4,
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)',
                    boxShadow: '0 6px 20px rgba(37, 99, 235, 0.5)',
                    transform: 'translateY(-2px)'
                  },
                  '&:active': {transform: 'translateY(0)'}
                }}
              >
                Select Location
              </Button>
              {backendError?.location && (
                <span className={'ml-3 text-red-500'}>Location is required.</span>
              )}


              {openDialog && (
                <MapDialog
                  open={openDialog}
                  onClose={() => setOpenDialog(false)}
                  defaultPosition={branchPosition}
                  onSelectLocation={(pos) => {
                    setBranchPosition(pos)
                    setBranchData({
                      ...branchData,
                      latitude: pos[0],
                      longitude: pos[1]
                    })
                  }}
                />
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-4">
              <Button
                variant="outlined"
                onClick={() => {
                  setLoading(true),
                    router.back()
                }}
                sx={{
                  textTransform: 'none',
                  borderRadius: '10px',
                  px: 4,
                  py: 1.2,
                  borderColor: '#2563eb',
                  color: '#2563eb',
                  fontWeight: 600,
                  '&:hover': {
                    background: 'rgba(37,99,235,0.1)',
                    borderColor: '#1e40af'
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                type={'submit'}
                variant="contained"
                sx={{
                  background: 'linear-gradient(to right, #2563eb, #1e40af)',
                  textTransform: 'none',
                  borderRadius: '10px',
                  px: 4,
                  py: 1.2,
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)'
                  }
                }}
              >
                Save Branch
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
