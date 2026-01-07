'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, MenuItem, Box } from '@mui/material'
import { MoveRight, UserRound, Computer, MessageSquare, Building2 } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { useLoader } from '@/context/LoaderContext.js'
import axiosAuth from "@/lib/axios.js";

const page = () => {
  const navigate = useRouter()
const {setLoading} = useLoader()

  const params = useParams()
  const id = params.id

  const [redirect_reason, setRedirectReason] = useState('')

  const [token, setToken] = useState(null)
  const getToken = async () => {
    try {

      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/${id}`)
      console.log(res)

      if (res.data.status === true) {
        setToken(res.data.token)
      }

    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getToken()
  }, [])

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/redirect/${id}`, { redirect_reason })
      if (res.data.status === true) {
        toast.success(res.data.message)
        setLoading(true)
        navigate.push('/service-agent/dashboard/work-panel')
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="flex justify-center">
      <Card className="w-[700px] rounded-2xl shadow-xl border border-gray-200">
        {/* Header */}
        <div className="h-44 bg-purple-600 flex items-center justify-center gap-3 rounded-t-2xl shadow-md">
          <div className="p-4 bg-white rounded-xl shadow-inner">
            <MoveRight size={38} className="text-indigo-600" />
          </div>
          <h1 className="text-white text-3xl font-bold tracking-wide">Redirect Customer</h1>
        </div>

        {/* Form */}
        <CardContent className="p-8">
          <form onSubmit={handleOnSubmit}>
            <div className="flex flex-col gap-6">

              {/* Branch Name */}
              <div>
                <Box className="p-4 mb-5 bg-blue-50 border border-blue-100 rounded-xl flex items-center">
                  <div className="p-3 bg-purple-500 rounded-lg">
                    <Computer size={22} color="white" />
                  </div>
                  <div className={'flex'}>
                    <p className="ml-5 text-xl font-bold text-purple-600 uppercase tracking-tighter">Counter Number</p>
                    <p className="ml-5 text-xl font-bold text-purple-800">{token?.counter?.number}</p>
                  </div>
                </Box>
              </div>

              <div>
                <Box className="p-4 mb-5 bg-blue-50 border border-blue-100 rounded-xl flex items-center">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <UserRound size={22} color="white" />
                  </div>
                  <div>
                    <p className="ml-5 text-xl font-bold text-blue-600 uppercase tracking-tighter">Client Name</p>
                    <p className="ml-2 text-lg font-bold text-blue-800">{`${token?.user.first_name} ${token?.user?.last_name}` || ''}</p>
                  </div>
                </Box>
              </div>


              {/* Select Counter */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500 rounded-lg">
                  <MessageSquare size={22} color="white" />
                </div>
                <TextField
                  select
                  fullWidth
                  name={redirect_reason}
                  label="Select Reason"
                  onChange={(e) => setRedirectReason(e.target.value)}
                  variant="outlined"
                >
                  <MenuItem>-- Select Reason --</MenuItem>
                  <MenuItem value="System Down">System down</MenuItem>
                  <MenuItem value="Techinical Error">Technical Error</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </div>

              {/* Buttons */}
              <div className="flex justify-center gap-4 mt-4">
                <Button
                  onClick={()=>navigate.back()}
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

export default page
