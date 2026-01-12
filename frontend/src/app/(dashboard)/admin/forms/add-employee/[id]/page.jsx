'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  Card, CardContent, Button, TextField, Box,
  Typography, Skeleton, MenuItem, Avatar
} from '@mui/material'
import {
  User, Mail, ShieldCheck, Save, ArrowLeft
} from 'lucide-react'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from '@/lib/axios.js'

const Page = () => {
  const params = useParams()
  const navigate = useRouter()
  const { setLoading } = useLoader()

  const userId = params.id
  const [userData, setUserData] = useState(null)
  const [isFetching, setIsFetching] = useState(true)
  const [role, setRole] = useState('')

  useEffect(() => {
    const getUserData = async () => {
      setIsFetching(true)
      try {
        const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_USER_ENDPOINT}/user/${userId}`)
        console.log("User Data: ", res.data)
        console.log(userId)
        setUserData(res.data.users);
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
    if (!role) return toast.error('Please select a role')

    setLoading(true)
    try {

      const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/employee/`, {
        userId: userId,
        role: role
      });

      if (res.data.status) {
        toast.success('Role updated successfully')
        navigate.push('/admin/dashboard/employee')
      }
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to update role')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center p-6 bg-gray-50 min-h-screen">
      <Card className="w-full max-w-[600px] rounded-2xl shadow-2xl border border-gray-200 h-fit">

        {/* Header */}
        <div className="h-40 bg-gradient-to-r from-indigo-700 to-blue-800 flex flex-col items-center justify-center gap-3 rounded-t-2xl relative">
          <Button
            onClick={() => navigate.back()}
            className="absolute top-4 left-4 text-white/80 hover:text-white"
            startIcon={<ArrowLeft size={18} />}
          > Back </Button>
          <h1 className="text-white text-2xl font-bold">Assign Employee Role</h1>
        </div>

        <CardContent className="p-8">
          <form onSubmit={handleOnSubmit}>

            {/* User Info Summary */}
            <Box className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
                {userData?.first_name?.charAt(0)}
              </Avatar>
              <div>
                <Typography variant="h6" className="font-bold">
                  {isFetching ? <Skeleton width={150} /> : `${userData?.first_name} ${userData?.last_name}`}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {isFetching ? <Skeleton width={200} /> : userData?.email}
                </Typography>
              </div>
            </Box>

            {/* Role Selection Only */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-600 rounded-lg shadow-md">
                  <ShieldCheck size={24} color="white" />
                </div>
                <TextField
                  select
                  fullWidth
                  label="Select System Role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  helperText="Assigning a role grants specific permissions to this user."
                >
                  <MenuItem value="manager">Branch Manager</MenuItem>
                  <MenuItem value="service_agent">Service Agent</MenuItem>
                </TextField>
              </div>
            </div>

            {/* Submit Actions */}
            <div className="flex justify-end mt-10 pt-6 border-t">
              <Button
                type="submit"
                variant="contained"
                disabled={isFetching || !userData}
                fullWidth
                sx={{
                  backgroundColor: '#1d4ed8',
                  borderRadius: '12px',
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  textTransform: 'none',
                }}
                startIcon={<Save size={20} />}
              >
                Update Permissions
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default Page
