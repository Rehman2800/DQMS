'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, MenuItem } from '@mui/material'
import { MonitorCheck, UserRound, Building2, Hash } from 'lucide-react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'

const AssignCounterCard = () => {
  const navigate = useRouter();
  const params = useParams()
  const userId = params.id
  const branchId = params.branchId

  const [counters, setCounters] = useState([])
  const getCounters = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/getcounters/${branchId}`)
      setCounters(res.data.counter)
    } catch (error) {
      console.log(error)
    }
  }

  const [branchName, setBranchName] = useState()
  const getBranch = async () => {

    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/getbranch/${branchId}`)
      setBranchName(res.data.branch.name)
    } catch (error) {
      console.log(error)
    }
  }

  const [employeeName, setEmployeeName] = useState()
  const getEmployee = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employee/${userId}`)
      setEmployeeName(`${res.data.employee.user.first_name} ${res.data.employee.user.last_name}`)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getBranch()
    getEmployee()
    getCounters()
  }, [])


  const [counterId, setCounterId] = useState()
  const handleOnSubmit = async (e) => {
    e.preventDefault()
    try {
      console.log('BranchId: ', branchId)
      const res = await axios.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/assign/counter/${userId}/${branchId}/${counterId}`)
      console.log(res)
      if (res.data.status === true) {
        toast.success(res.data.message);
        navigate.push('/branch-admin/service-agent');
      }
      console.log('BranchId: ', branchId)
      console.log('Working')
    } catch (error) {
      console.log(error)
      toast.error(error.response.data.message)
    }
  }


  return (
    <div className="flex justify-center">
      <Card className="w-[700px] rounded-2xl shadow-xl border border-gray-200">
        {/* Header */}
        <div
          className="h-44 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 flex items-center justify-center gap-3 rounded-t-2xl shadow-md">
          <div className="p-4 bg-white rounded-xl shadow-inner">
            <MonitorCheck size={38} className="text-indigo-600" />
          </div>
          <h1 className="text-white text-3xl font-bold tracking-wide">Assign Counter</h1>
        </div>

        {/* Form */}
        <CardContent className="p-8">
          <form onSubmit={handleOnSubmit}>
            <div className="flex flex-col gap-6">

              {/* Branch Name */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500 rounded-lg">
                  <Building2 size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Branch Name"
                  placeholder="e.g. Main Branch"
                  variant="outlined"
                  InputProps={{
                    readOnly: true
                  }}
                  value={branchName}
                  InputLabelProps={{ shrink: true }}
                />
              </div>

              {/* Select Agent */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <UserRound size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Service Agent"
                  variant="outlined"
                  InputProps={{
                    readOnly: true
                  }}
                  value={employeeName}
                  InputLabelProps={{ shrink: true }}
                >
                </TextField>
              </div>

              {/* Select Counter */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500 rounded-lg">
                  <Hash size={22} color="white" />
                </div>
                <TextField
                  select
                  fullWidth
                  label="Select Counter"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="">-- Select Counter --</MenuItem>
                  {
                    counters?.map((counter) => {
                      return (
                        <MenuItem
                          key={counter.id}
                          value={counter.id}
                          onClick={() => {
                            setCounterId(counter.id)
                          }}>Counter {counter?.number} </MenuItem>
                      )
                    })
                  }

                </TextField>
              </div>


              {/* Buttons */}
              <div className="flex justify-center gap-4 mt-4">
                <Button
                  variant="outlined"
                  color="secondary"
                  sx={{
                    borderRadius: '12px',
                    px: 4,
                    py: 1,
                    textTransform: 'none'
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type={'submit'}
                  variant="contained"
                  disabled={!counterId}
                  sx={{
                    backgroundColor: '#4f46e5',
                    '&:hover': { backgroundColor: '#4338ca' },
                    borderRadius: '12px',
                    px: 4,
                    py: 1,
                    textTransform: 'none'
                  }}
                >
                  Assign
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
