'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField } from '@mui/material'
import { MonitorDot, Building2, MapPin, Hash } from 'lucide-react'
import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const CardAddCounter = () => {
  const navigate = useRouter()

  const [user, setUser] = useState()
  useEffect(() => {
    try {
      setUser(JSON.parse(Cookies.get('user')))
    } catch (e) {
      setUser(null)
    }
  }, [])

  const [counterNo, setCounterNo] = useState()
  const [branchData, setBranchData] = useState()
  const [counterLocation, setCounterLocation] = useState()

  const getCounterNumber = async () => {
    if (!user)
      return
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/new/counter/number/${user.employees.branch_id}`)
      setCounterNo(res.data.counter_no)
      setBranchData(res.data.branch)
      console.log(res)
    } catch (e) {
      console.log(e)
    }
  }

  useEffect(() => {
    getCounterNumber()
  }, [user])

  const handleOnSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/create/${user?.employees?.branch_id}`)
      if (res.data.status === true) {
        toast.success(res.data.message)
        navigate.push('/manager/counter')
      }
    } catch (e) {
      console.log(e)
      toast.error('Cannot create counter at the moment kindly try again later')
    }

  }

  return (
    <div className="flex justify-center">
      <Card className="w-[700px] rounded-2xl shadow-xl border border-gray-200">
        {/* Header */}
        <div
          className="h-44 bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 flex items-center justify-center gap-3 rounded-t-2xl shadow-md">
          <div className="p-4 bg-white rounded-xl shadow-inner">
            <MonitorDot size={38} className="text-emerald-600" />
          </div>
          <h1 className="text-white text-3xl font-bold tracking-wide">Add Counter</h1>
        </div>

        {/* Form */}
        <CardContent className="p-8">
          <form onSubmit={handleOnSubmit}>
            <div className="flex flex-col gap-6">

              {/* Counter Number */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <Hash size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Counter Number"
                  placeholder="e.g. 10"
                  variant="outlined"
                  InputProps={{
                    readOnly: true
                  }}
                  InputLabelProps={{ shrink: true }}
                  value={counterNo}
                />
              </div>

              {/* Branch Name */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500 rounded-lg">
                  <Building2 size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Branch Name"
                  placeholder="e.g. City Branch"
                  variant="outlined"
                  InputProps={{
                    readOnly: true
                  }}
                  InputLabelProps={{ shrink: true }}
                  value={branchData?.name}
                />
              </div>

              {/* Location (optional) */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500 rounded-lg">
                  <MapPin size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Location (Optional)"
                  placeholder="e.g. Ground Floor, Section A"
                  variant="outlined"
                  value={counterLocation}
                  onChange={(e) => setCounterLocation(e.target.value)}
                />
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
                  sx={{
                    backgroundColor: '#16a34a',
                    '&:hover': { backgroundColor: '#15803d' },
                    borderRadius: '12px',
                    px: 4,
                    py: 1,
                    textTransform: 'none'
                  }}
                >
                  Save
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
