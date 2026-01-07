'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, MenuItem, Box, Typography, Skeleton } from '@mui/material'
import { MonitorCheck, UserRound, Building2, Hash } from 'lucide-react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from "@/lib/axios.js"; // Import your loader

const AssignCounterCard = () => {
  const navigate = useRouter();
  const params = useParams()
  const userId = params.id
  const branchId = params.branchId

  const { setLoading } = useLoader() // Access global loader state

  const [counters, setCounters] = useState([])
  const [branchName, setBranchName] = useState('')
  const [employeeName, setEmployeeName] = useState('')
  const [counterId, setCounterId] = useState('')
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  const fetchData = async () => {
    setIsInitialLoading(true)
    try {
      const [countersRes, branchRes, employeeRes] = await Promise.all([
        axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/free/counters/${branchId}`),
        axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/getbranch/${branchId}`),
        axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employee/${userId}`)
      ])

      setCounters(countersRes.data.counter)
      setBranchName(branchRes.data.branch.name)
      setEmployeeName(`${employeeRes.data.employee.user.first_name} ${employeeRes.data.employee.user.last_name}`)
    } catch (error) {
      console.error("Error fetching data:", error)
      toast.error("Failed to load assignment details")
    } finally {
      setIsInitialLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/assign/counter/${userId}/${branchId}/${counterId}`)
      if (res.data.status === true) {
        toast.success(res.data.message);
        setLoading(true)
        navigate.push('/manager/service-agent');
      }
    } catch (error) {
      setLoading(false)
      toast.error(error.response?.data?.message || "Assignment failed")
    }
  }

  // Reusable Display Card for read-only info
  const InfoBox = ({ icon: Icon, label, value, bgColor, loading }) => (
    <Box className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 shadow-sm" sx={{ backgroundColor: '#f8fafc' }}>
      <div className={`p-3 ${bgColor} rounded-lg shadow-md`}>
        <Icon size={20} color="white" />
      </div>
      <div className="flex flex-col">
        <Typography variant="caption" className="text-gray-500 font-bold uppercase tracking-tighter">
          {label}
        </Typography>
        {loading ? (
          <Skeleton width={140} height={24} />
        ) : (
          <Typography variant="body1" className="text-slate-800 font-bold">
            {value || 'Not found'}
          </Typography>
        )}
      </div>
    </Box>
  )

  return (
    <div className="flex justify-center p-6">
      <Card className="w-full max-w-[750px] rounded-2xl shadow-2xl border border-gray-200">
        {/* Header Section */}
        <div className="h-44 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 flex flex-col items-center justify-center gap-2 rounded-t-2xl">
          <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
            <div className="p-4 bg-white rounded-full shadow-lg">
              <MonitorCheck size={36} className="text-indigo-600" />
            </div>
          </div>
          <h1 className="text-white text-3xl font-extrabold tracking-tight">Assign Counter</h1>
        </div>

        <CardContent className="p-10">
          <form onSubmit={handleOnSubmit}>
            {/* Top Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <InfoBox
                icon={Building2}
                label="Selected Branch"
                value={branchName}
                bgColor="bg-purple-600"
                loading={isInitialLoading}
              />
              <InfoBox
                icon={UserRound}
                label="Service Agent"
                value={employeeName}
                bgColor="bg-blue-600"
                loading={isInitialLoading}
              />
            </div>

            <div className="flex flex-col gap-8">
              {/* Select Counter Section */}
              <div className="flex flex-col gap-3">
                <Typography variant="body2" className="text-slate-600 font-bold ml-1">
                  Assign to Available Counter
                </Typography>
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-emerald-500 rounded-xl shadow-lg shrink-0">
                    <Hash size={24} color="white" />
                  </div>
                  <TextField
                    select
                    fullWidth
                    label="Select Counter"
                    value={counterId}
                    onChange={(e) => setCounterId(e.target.value)}
                    variant="outlined"
                    disabled={isInitialLoading}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  >
                    <MenuItem value="" disabled>-- Choose a Counter --</MenuItem>
                    {counters?.map((counter) => (
                      <MenuItem key={counter.id} value={counter.id}>
                        Counter No: {counter?.number} {counter?.location ? `(${counter.location})` : ''}
                      </MenuItem>
                    ))}
                  </TextField>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-4">
                <Button
                  onClick={() => {
                    setLoading(true),
                    navigate.back()
                  }}
                  variant="text"
                  sx={{ color: '#64748b', fontWeight: 700, textTransform: 'none', px: 3 }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={!counterId || isInitialLoading}
                  sx={{
                    backgroundColor: '#4f46e5',
                    '&:hover': { backgroundColor: '#4338ca' },
                    borderRadius: '12px',
                    px: 6,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.3)'
                  }}
                >
                  Confirm Assignment
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default AssignCounterCard
