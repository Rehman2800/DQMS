'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, MenuItem, Box, Typography, Skeleton } from '@mui/material'
import { MonitorCheck, UserRound, Building2, Hash, ArrowRightLeft } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from "@/lib/axios.js";

const AssignCounterCard = () => {
  const navigate = useRouter()
  const params = useParams()
  const { setLoading } = useLoader()

  const { id: userId, branchId, counterId } = params

  const [branchName, setBranchName] = useState('')
  const [employeeName, setEmployeeName] = useState('')
  const [prevCounter, setPrevCounter] = useState('')
  const [counters, setCounters] = useState([])
  const [filterCounter, setFilterCounter] = useState([])
  const [newCounterId, setNewCounterId] = useState('')
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  const fetchData = async () => {
    setIsInitialLoading(true)
    try {
      const [branchRes, employeeRes, counterRes, allCountersRes] = await Promise.all([
        axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/getbranch/${branchId}`),
        axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employee/${userId}`),
        axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/getcounter/${counterId}`),
        axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/counters/${branchId}`)
      ])
      console.log(allCountersRes)
      setBranchName(branchRes.data.branch.name)
      setEmployeeName(`${employeeRes.data.employee.user.first_name} ${employeeRes.data.employee.user.last_name}`)
      setPrevCounter(counterRes.data.counter.number)
      setCounters(allCountersRes.data.counter)
    } catch (error) {
      console.error(error)
      toast.error('Failed to load counter details')
    } finally {
      setIsInitialLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    const filtered = counters.filter((c) => Number(c.id) !== Number(counterId))
    setFilterCounter(filtered)
  }, [counters, counterId])

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/assign/counter/${userId}/${branchId}/${newCounterId}`)
      if (res.data.status === true) {
        toast.success('Counter changed successfully')
        setLoading(true)
        navigate.push('/manager/service-agent')
      }
    } catch (error) {
      setLoading(false)
      toast.error(error.response?.data?.message || 'Something went wrong')
    }
  }

  // Styled Info Card Component
  const StatusCard = ({ icon: Icon, label, value, bgColor, loading }) => (
    <Box className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 shadow-sm bg-slate-50/50">
      <div className={`p-2.5 ${bgColor} rounded-lg shadow-sm`}>
        <Icon size={18} color="white" />
      </div>
      <div className="flex flex-col overflow-hidden">
        <Typography variant="caption" className="text-gray-500 font-bold uppercase text-[10px] tracking-tight">
          {label}
        </Typography>
        {loading ? (
          <Skeleton width={80} height={20} />
        ) : (
          <Typography variant="body2" className="text-slate-800 font-bold truncate">
            {value || '---'}
          </Typography>
        )}
      </div>
    </Box>
  )

  return (
    <div className="flex justify-center p-6">
      <Card className="w-full max-w-[750px] rounded-2xl shadow-2xl border border-gray-200">
        {/* Header */}
        <div
          className="h-44 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 flex flex-col items-center justify-center gap-2 rounded-t-2xl">
          <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
            <div className="p-4 bg-white rounded-full shadow-lg">
              <ArrowRightLeft size={36} className="text-indigo-600" />
            </div>
          </div>
          <h1 className="text-white text-3xl font-extrabold tracking-tight">Change Counter</h1>
        </div>

        <CardContent className="p-10">
          <form onSubmit={handleOnSubmit}>
            {/* Top Status Dashboard */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
              <StatusCard
                icon={Building2}
                label="Branch"
                value={branchName}
                bgColor="bg-purple-600"
                loading={isInitialLoading}
              />
              <StatusCard
                icon={UserRound}
                label="Agent"
                value={employeeName}
                bgColor="bg-blue-600"
                loading={isInitialLoading}
              />
              <StatusCard
                icon={Hash}
                label="Current"
                value={`Counter ${prevCounter}`}
                bgColor="bg-orange-500"
                loading={isInitialLoading}
              />
            </div>

            <div className="flex flex-col gap-8">
              {/* New Selection Section */}
              <div className="flex flex-col gap-3">
                <Typography variant="body2" className="text-slate-600 font-bold ml-1">
                  Select New Target Counter
                </Typography>
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-emerald-500 rounded-xl shadow-lg shrink-0">
                    <Hash size={24} color="white" />
                  </div>
                  <TextField
                    select
                    fullWidth
                    label="Choose Counter"
                    value={newCounterId}
                    onChange={(e) => setNewCounterId(e.target.value)}
                    variant="outlined"
                    disabled={isInitialLoading}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  >
                    <MenuItem value="" disabled>-- Select New Counter --</MenuItem>
                    {filterCounter.map((counter) => (
                      <MenuItem key={counter.id} value={counter.id}>
                        Counter {counter.number} {counter.location ? `(${counter.location})` : ''} {counter.employees[0] ? `(${counter.employees[0].user.first_name} ${counter.employees[0].user.last_name})` : '(Vacant)'}
                      </MenuItem>
                    ))}
                  </TextField>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-4">
                <Button
                  onClick={() => navigate.back()}
                  variant="text"
                  sx={{ color: '#64748b', fontWeight: 700, textTransform: 'none' }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={!newCounterId || isInitialLoading}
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
                  Update Assignment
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
