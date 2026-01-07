'use client'

import { useEffect, useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, Checkbox, FormControlLabel } from '@mui/material'
import { Building2, MapPin, Settings, User, Mail, Phone } from 'lucide-react'
import MapDialog from '@/app/(dashboard)/admin/dialog/MapDialog.jsx'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";

export default function CardUser() {
  const { id } = useParams()

  const [branch, setBranch] = useState(null)
  const [finalData, setFinalData] = useState({});
  const [formData, setFormData] = useState({
    phone_number: '',
    all_time_active: false,
    opening_time: '',
    closing_time: '',
    address: '',
    latitude: '',
    longitude: ''
  })
  const [branchPosition, setBranchPosition] = useState([31.5204, 74.3587])
  const [openDialog, setOpenDialog] = useState(false)
  const [isChanged, setIsChanged] = useState(false)

  // === Fetch branch data ===
  useEffect(() => {
    const getBranchData = async () => {
      try {
        console.log("ID: ", id)
        const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/getbranch/${id}`)

        const b = res.data.branch
        setBranch(b)
        setFormData({
          phone_number: b?.phone_number || '',
          all_time_active: b?.all_time_active || false,
          opening_time: b?.opening_time || '',
          closing_time: b?.closing_time || '',
          address: b?.address || '',
          latitude: b?.latitude || '',
          longitude: b?.longitude || ''
        })
        setBranchPosition([b?.latitude || 31.5204, b?.longitude || 74.3587])
      } catch (error) {
        console.error(error)
        toast.error('Failed to load branch data')
      }
    }
    getBranchData()
  }, [id])

  // === Handle input changes ===
  const handleOnChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
    setIsChanged(true)
    setBackendError({});
  }

  const handleAllTimeActive = (e) => {
    setFormData( {
      ...formData,
    [e.target.name]: !(formData.all_time_active),
    })
    setIsChanged(true);
  }


  const handleOpenDialog = () => setOpenDialog(true)

  const handleLocationSelect = (pos) => {
    setBranchPosition(pos)
    setFormData((prev) => ({
      ...prev,
      latitude: pos[0],
      longitude: pos[1]
    }))
    setIsChanged(true)
  }


  const [backendError, setBackendError] = useState({
    phone_number: '',
    all_time_active: '',
    opening_time: '',
    closing_time: '',
    address: '',
  });


  useEffect(() => {
    console.log("Backend Errors",backendError);
    console.log("Updated Data",formData);

    if (formData.all_time_active === true) {
      setFinalData({
        phone_number:formData.phone_number,
        all_time_active: formData.all_time_active,
        opening_time: null,
        closing_time: null,
        latitude: formData.latitude,
        longitude: formData.longitude,
        address: formData.address
      });
    } else {
      setFinalData({
        phone_number:formData.phone_number,
        all_time_active: false,
        opening_time: formData.opening_time,
        closing_time: formData.closing_time,
        latitude: formData.latitude,
        longitude: formData.longitude,
        address: formData.address
      });
    }
    console.log(finalData)
  }, [backendError,formData])

  // === Submit updated data ===
  const navigate = useRouter();

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/update/${id}`, finalData)
      if (res.data.status) {
        console.log(res.data)
        toast.success('Branch data updated successfully')
        setIsChanged(false)
        navigate.push('/admin/dashboard/branch');
      } else {
        const field = res.data.error;
        await setBackendError({

          // name: field.name[0] ?? null,
          email: field.email[0] ?? null,
          phone_number: field.phone_number[0] ?? null,
          opening_time: field.opening_time[0] ?? null,
          closing_time: field.closing_time[0] ?? null,
          address: field.address[0] ?? null,
          location: field.latitude[0] ?? null,
        });
        toast.error('Failed to update branch')
      }
    } catch (error) {
      setBackendError(error.response.data.error);
      console.error(error.response.data.error)
      toast.error('Cannot update branch data')
    }
  }



  if (!branch) return <div className="p-10 text-center text-purple-700">Loading...</div>

  return (
    <div className="flex justify-center mt-10">
      <Card className="w-[950px] shadow-2xl rounded-2xl border border-purple-200">
        {/* === Header === */}
        <div className="h-48 bg-gradient-to-r from-purple-700 via-purple-600 to-purple-400 flex items-center justify-center px-8 rounded-t-2xl shadow-lg">
          <span className="p-3 mr-3 bg-white rounded-xl shadow-md">
            <Building2 size={35} className="text-purple-700" />
          </span>
          <h1 className="text-white text-3xl font-semibold tracking-wide">Edit Branch</h1>
        </div>

        {/* === Content === */}
        <CardContent className="p-8 bg-gradient-to-br from-purple-50 to-white">
          <form onSubmit={handleOnSubmit}>
            {/* Branch Info */}
            <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
              <InfoCard icon={<Settings size={28} color="white" />} label="Branch Code" value={branch?.code} />
              <InfoCard icon={<User size={28} color="white" />} label="Branch Admin" value={branch?.name} />
            </div>

            {/* Email */}
            <InfoCard
              icon={<Mail size={28} color="white" />}
              label="Email"
              value={branch?.email}
              className="mb-5"
            />

            {/* Phone & Active */}
            <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
              <TextField
                fullWidth
                type="text"
                label="Phone Number"
                error={backendError?.phone_number}
                helperText={backendError?.phone_number || null}
                name="phone_number"
                value={formData?.phone_number}
                onChange={handleOnChange}
                placeholder="e.g. +92 300 1234567"
                InputProps={{
                  startAdornment: <Phone size={18} className="mr-2 text-purple-600" />
                }}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData?.all_time_active}
                    name={'all_time_active'}
                    onChange={handleAllTimeActive}
                    sx={{
                      color: '#9333ea',
                      '&.Mui-checked': { color: '#9333ea' }
                    }}
                  />
                }
                label="All Time Active"
                className="bg-purple-50 px-3 rounded-lg border border-purple-200 flex-1 flex items-center justify-center"
              />
            </div>

            {/* Time Fields */}
            {!formData?.all_time_active && (
              <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
                <TextField
                  fullWidth
                  type="time"
                  name="opening_time"
                  label="Opening Time"
                  error={backendError?.opening_time}
                  helperText={backendError?.opening_time}
                  onChange={handleOnChange}
                  value={formData?.opening_time}
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  fullWidth
                  type="time"
                  name="closing_time"
                  label="Closing Time"
                  error={backendError?.closing_time}
                  helperText={backendError?.closing_time}
                  onChange={handleOnChange}
                  value={formData?.closing_time}
                  InputLabelProps={{ shrink: true }}
                />
              </div>
            )}

            {/* Address */}
            <TextField
              fullWidth
              name="address"
              value={formData?.address}
              onChange={handleOnChange}
              error={backendError?.address}
              helperText={backendError?.address || null}
              multiline
              minRows={2}
              label="Address"
              placeholder="Enter full branch address..."
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              className="mb-5"
            />

            {/* Map */}
            <div className="mb-5">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2 text-purple-700">
                <MapPin size={22} /> Branch Location
              </h2>
              <Button
                variant="contained"
                onClick={handleOpenDialog}
                startIcon={<MapPin size={20} />}
                sx={{
                  background: 'linear-gradient(135deg, #7e22ce 0%, #a855f7 100%)',
                  color: '#fff',
                  fontWeight: 600,
                  borderRadius: '12px',
                  px: 3,
                  py: 1.4
                }}
              >
                Select Location
              </Button>

              {openDialog && (
                <MapDialog
                  open={openDialog}
                  onClose={() => setOpenDialog(false)}
                  defaultPosition={branchPosition}
                  onSelectLocation={handleLocationSelect}
                />
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-6">
              <Button variant="outlined" color="secondary" sx={{ borderColor: '#9333ea', color: '#9333ea' }}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!isChanged}
                variant="contained"
                sx={{
                  background: isChanged
                    ? 'linear-gradient(to right, #9333ea, #7e22ce)'
                    : 'linear-gradient(to right, #c084fc, #a855f7)',
                  textTransform: 'none',
                  borderRadius: '10px',
                  px: 4,
                  py: 1.2,
                  fontWeight: 600,
                  opacity: isChanged ? 1 : 0.6,
                  cursor: isChanged ? 'pointer' : 'not-allowed'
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

const InfoCard = ({ icon, label, value, className = '' }) => (
  <div
    className={`w-full h-25 p-5 bg-gradient-to-r from-purple-100 to-purple-50 rounded-lg flex items-center border border-purple-200 hover:shadow-md transition-all duration-300 ${className}`}
  >
    <div className="p-4 bg-purple-600 rounded-xl flex justify-center items-center shadow-md">{icon}</div>
    <div className="flex flex-col ml-3">
      <span className="text-purple-800 font-medium">{label}</span>
      <span className="text-2xl font-bold text-purple-700 break-all">{value}</span>
    </div>
  </div>
)
