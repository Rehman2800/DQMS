'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, Box, Typography, Skeleton } from '@mui/material'
import { MonitorDot, Building2, MapPin, Hash } from 'lucide-react'
import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from "@/lib/axios.js"; // Importing your loader

const CardAddCounter = () => {
  const navigate = useRouter()
  const { setLoading } = useLoader() // Use your global loader

  const [user, setUser] = useState()
  const [counterNo, setCounterNo] = useState()
  const [branchData, setBranchData] = useState()
  const [counterLocation, setCounterLocation] = useState('')
  const [isFetching, setIsFetching] = useState(true)

  useEffect(() => {
    try {
      const userData = Cookies.get('user')
      if (userData) setUser(JSON.parse(userData))
    } catch (e) {
      setUser(null)
    }
  }, [])

  const branchId = user?.employees?.branch_id;

  const getCounterNumber = async () => {
    if (!user?.employees?.branch_id) return
    setIsFetching(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/new/counter/number/${branchId}`)
      setCounterNo(res.data.counter_no)
      setBranchData(res.data.branch)
    } catch (e) {
      console.log(e)
    } finally {
      setIsFetching(false)
    }
  }

  useEffect(() => {
    getCounterNumber()
  }, [user, branchId])

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    setLoading(true) // Trigger your full-page loader
    try {
      const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/counter`, {
        branchId: branchId,
        location: counterLocation // Assuming your API takes the location
      })
      if (res.data.status === true) {
        toast.success(res.data.message)
        navigate.push('/manager/counter')
      }
    } catch (e) {
      console.log(e)
      toast.error('Cannot create counter at the moment')
      setLoading(false) // Hide loader if there is an error
    }
  }

  // Reusable Info Card Component
  const InfoDisplay = ({ icon: Icon, label, value, bgColor, iconColor, loading }) => (
    <Box className={`flex items-center gap-4 p-4 rounded-xl border border-gray-100 shadow-sm`} sx={{ backgroundColor: '#f9fafb' }}>
      <div className={`p-3 ${bgColor} rounded-lg shadow-sm`}>
        <Icon size={22} color="white" />
      </div>
      <div className="flex flex-col">
        <Typography variant="caption" className="text-gray-500 font-medium uppercase tracking-wider">
          {label}
        </Typography>
        {loading ? (
          <Skeleton width={120} height={30} />
        ) : (
          <Typography variant="h6" className="text-gray-800 font-bold">
            {value || 'N/A'}
          </Typography>
        )}
      </div>
    </Box>
  )

  return (
    <div className="flex justify-center p-4">
      <Card className="w-full max-w-[700px] rounded-2xl shadow-2xl border border-gray-200">
        {/* Header */}
        <div className="h-44 bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 flex flex-col items-center justify-center gap-2 rounded-t-2xl shadow-md">
          <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
            <div className="p-3 bg-white rounded-full shadow-lg">
              <MonitorDot size={32} className="text-emerald-600" />
            </div>
          </div>
          <h1 className="text-white text-3xl font-bold tracking-tight">Add New Counter</h1>
        </div>

        <CardContent className="p-10">
          <form onSubmit={handleOnSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {/* Counter Number Card */}
              <InfoDisplay
                icon={Hash}
                label="Assigning Counter"
                value={`Counter #${counterNo}`}
                bgColor="bg-blue-600"
                loading={isFetching}
              />

              {/* Branch Name Card */}
              <InfoDisplay
                icon={Building2}
                label="Target Branch"
                value={branchData?.name}
                bgColor="bg-purple-600"
                loading={isFetching}
              />
            </div>

            <div className="flex flex-col gap-6">
              {/* Location Input (Active Field) */}
              <div className="flex flex-col gap-2">
                <Typography variant="body2" className="text-gray-600 ml-1 font-semibold">
                  Physical Location
                </Typography>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-500 rounded-lg shadow-md shrink-0">
                    <MapPin size={22} color="white" />
                  </div>
                  <TextField
                    fullWidth
                    placeholder="e.g. Ground Floor, Section A"
                    variant="outlined"
                    value={counterLocation}
                    onChange={(e) => setCounterLocation(e.target.value)}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 mt-6">
                <Button
                  onClick={() => navigate.back()}
                  variant="text"
                  sx={{ color: '#6b7280', fontWeight: 600, textTransform: 'none' }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isFetching}
                  sx={{
                    backgroundColor: '#16a34a',
                    '&:hover': { backgroundColor: '#15803d' },
                    borderRadius: '12px',
                    px: 6,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    boxShadow: '0 4px 14px 0 rgba(22, 163, 74, 0.39)'
                  }}
                >
                  Confirm & Save
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardAddCounter
