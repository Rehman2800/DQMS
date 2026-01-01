'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import {
  Card, CardContent, Button, TextField, Box,
  Typography, Skeleton, MenuItem, Avatar
} from '@mui/material'
import {
  User, Mail, Phone, MapPin,
  ShieldCheck, Landmark, Save, ArrowLeft
} from 'lucide-react'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from '@/lib/axios.js'

const Page = () => {
  const params = useParams()
  const navigate = useRouter()
  const { setLoading } = useLoader()
  setLoading(false)

  const userId = params.id
  const [userData, setUserData] = useState(null)
  const [isFetching, setIsFetching] = useState(true)

  // Form States
  const [role, setRole] = useState('')
  const [branchId, setBranchId] = useState('')
  const [branches, setBranches] = useState([])

  useEffect(() => {
    const getUserData = async () => {
      setIsFetching(true)
      try {
        const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_USER_ENDPOINT}/getuser/${userId}`)
        console.log('UserData: ', res.data)
        setUserData(res.data.users)
      } catch (e) {
        toast.error('Could not fetch user details')
      } finally {
        setIsFetching(false)
      }
    }
    getUserData()
  }, [userId])

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    if (!role || !branchId) return toast.error('Please select role and branch')

    setLoading(true)
    try {
      if (role === 'service_agent') {
        const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/create/agent/${userId}/${branchId}`)
        if (res.data.status) {
          toast.success('Employee created successfully')
          navigate.push('/admin/dashboard/employee')
        }
      } else if (role === 'manager') {
        const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/create/manager/${userId}/${branchId}`)
        if (res.data.status) {
          toast.success('Employee created successfully')
          setLoading(true)
          navigate.push('/admin/dashboard/employee')
        }
      }


    } catch (e) {
      toast.error('Promotion failed')
    } finally {
      setLoading(false)
    }
  }

  // Your Reusable Info Card Component
  const InfoDisplay = ({ icon: Icon, label, value, bgColor, loading }) => (
    <Box className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 shadow-sm"
      sx={{ backgroundColor: '#f9fafb' }}>
      <div className={`p-3 ${bgColor} rounded-lg shadow-sm`}>
        <Icon size={20} color="white" />
      </div>
      <div className="flex flex-col">
        <Typography variant="caption" className="text-gray-500 font-medium uppercase tracking-wider">
          {label}
        </Typography>
        {loading ? <Skeleton width={140} height={24} /> : (
          <Typography variant="body1" className="text-gray-800 mt-2 font-bold truncate max-w-[180px]">
            {value || 'N/A'}
          </Typography>
        )}
      </div>
    </Box>
  )

  const [isDisabled, setIsDisabled] = useState(true)
  useEffect(() => {
    async function getBranches() {
      if (role === 'manager') {
        try {
          setLoading(true)
          const res = await axios.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/branches/without/managers`)
          setBranches(res.data.branches)
          console.log('Branch Data: ', res)
        } catch (e) {
          console.log(e)
        } finally {
          setLoading(false)
        }

      } else if (role === 'service_agent') {
        try {
          setLoading(true)
          const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/getbranches`)
          setBranches(res.data.branches)
        } catch (e) {
          console.log(e)
        } finally {
          setLoading(false)
        }
      }
    }

    getBranches()
  }, [role])


  return (
    <div className="flex justify-center p-6 bg-gray-50 min-h-screen">
      <Card className="w-full max-w-[850px] rounded-2xl shadow-2xl border border-gray-200 h-fit">

        {/* Header - Using your Green Gradient Theme */}
        <div
          className="h-52 bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 flex flex-col items-center justify-center gap-3 rounded-t-2xl shadow-md relative">
          {/* <Button
            onClick={() => navigate.back()}
            className="absolute top-4 left-4 text-white/80 hover:text-white"
            startIcon={<ArrowLeft size={18} />}
          > Back </Button> */}

          <div className="p-1 bg-white/20 backdrop-blur-md rounded-full">
            <Avatar
              // src={user?.profile_pic}
              sx={{ width: 90, height: 90, border: '4px solid white', boxShadow: 3 }}
            />
          </div>
          <h1 className="text-white text-3xl font-bold tracking-tight">Employee Creation</h1>
        </div>

        <CardContent className="p-8">
          <form onSubmit={handleOnSubmit}>

            {/* User Details Grid */}
            <Typography variant="subtitle2" className="text-gray-400 mb-4 uppercase font-bold tracking-widest">
              User Profile
            </Typography>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <InfoDisplay icon={User} label="Full Name" value={`${userData?.first_name} ${userData?.last_name}`}
                bgColor="bg-blue-600" loading={isFetching} />
              <InfoDisplay icon={Mail} label="Email Address" value={userData?.email} bgColor="bg-emerald-600"
                loading={isFetching} />
              <InfoDisplay icon={Phone} label="Contact Number" value={userData?.phone_number} bgColor="bg-orange-500"
                loading={isFetching} />
              <InfoDisplay icon={MapPin} label="Home Address" value={userData?.address} bgColor="bg-purple-600"
                loading={isFetching} />
            </div>

            {/* Assignment Section */}
            <Typography variant="subtitle2" className="text-gray-400 mb-4 uppercase font-bold tracking-widest">
              Employment Details
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Role Selection */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-600 rounded-lg shadow-md shrink-0">
                    <ShieldCheck size={22} color="white" />
                  </div>
                  <TextField
                    select
                    fullWidth
                    label="Assign Role"
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value)
                      setIsDisabled(false)
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  >
                    <MenuItem value="manager">Branch Manager</MenuItem>
                    <MenuItem value="service_agent">Service Agent</MenuItem>
                  </TextField>
                </div>
              </div>

              {/* Branch Selection */}
              {/* Branch Selection */}
              <div className="flex flex-col gap-2">
                {/* Changed items-center to items-start to keep icon at the top */}
                <div className="flex items-start gap-3">
                  {/* Added mt-1.5 to align the icon visually with the input text */}
                  <div className="p-3 bg-rose-500 rounded-lg shadow-md shrink-0 mt-1.5">
                    <Landmark size={22} color="white" />
                  </div>
                  <TextField
                    // Disable if:
                    // 1. Initial state (isDisabled is true)
                    // 2. OR if Role is manager and no branches were found
                    disabled={isDisabled || (role === 'manager' && branches.length === 0)}
                    select
                    fullWidth
                    label="Select Branch"
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    error={role === 'manager' && branches.length === 0}
                    helperText={
                      role === 'manager' && branches.length === 0
                        ? 'All branches currently have managers assigned. Create a new branch or remove an existing manager to proceed.'
                        : null
                    }
                  >
                    {branches.length > 0 ? (
                      branches.map((branch) => (
                        <MenuItem key={branch.id} value={branch.id}>
                          {branch.name}
                        </MenuItem>
                      ))
                    ) : (
                      <MenuItem disabled>No available branches</MenuItem>
                    )}
                  </TextField>
                </div>
              </div>
            </div>

            {/* Submit Actions */}
            <div className="flex justify-end gap-4 mt-12 border-t pt-6">
              <Button
                type="submit"
                variant="contained"
                disabled={isFetching || !userData}
                sx={{
                  backgroundColor: '#1d4ed8',
                  '&:hover': { backgroundColor: '#1e40af' },
                  borderRadius: '12px',
                  px: 8,
                  py: 1.8,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  boxShadow: '0 4px 14px 0 rgba(29, 78, 216, 0.39)'
                }}
                startIcon={<Save size={20} />}
              >
                Promote to Employee
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default Page
