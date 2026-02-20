'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import axiosAuth from "@/lib/axios.js"
import { toast } from 'sonner'
import { useLoader } from '@/context/LoaderContext.js'

// MUI & Icons
import { Card, CardContent, Button, TextField, MenuItem, Box, Fade } from '@mui/material'
import { MoveRight, UserRound, Computer, MessageSquare, ArrowLeft } from 'lucide-react'

const Page = () => {
  const navigate = useRouter()
  const { setLoading } = useLoader()
  const params = useParams()
  const id = params.id

  const [redirect_reason, setRedirectReason] = useState('')
  const [token, setToken] = useState(null)

  const getToken = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/token/${id}`)
      if (res.data.status === true) {
        setToken(res.data.token)
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getToken()
  }, [id])

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    if (!redirect_reason) return toast.error("Please select a reason")

    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/redirect/${id}`, { redirect_reason })
      console.log(res)
      if (res.data.status === true) {
        toast.success(res.data.message)
        setLoading(true)
        navigate.push('/service-agent/work-panel')
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4 flex justify-center items-start">
      <Fade in={true} timeout={800}>
        <Card className="w-full max-w-[650px] border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[32px] overflow-hidden">

          {/* Header Section with Gradient */}
          <div className="relative h-48 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex flex-col items-center justify-center overflow-hidden">
            {/* Decorative background circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-2xl" />

            <div className="z-10 p-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 mb-3">
              <MoveRight size={32} className="text-white" />
            </div>
            <h1 className="z-10 text-white text-3xl font-extrabold tracking-tight">
              Redirect Customer
            </h1>
            <p className="z-10 text-indigo-100 text-sm opacity-90">Assign this token to a different department</p>
          </div>

          <CardContent className="p-10 bg-white">
            <form onSubmit={handleOnSubmit} className="space-y-8">

              {/* Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Counter Card */}
                <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-4 transition-all hover:shadow-md">
                  <div className="h-12 w-12 bg-purple-100 flex items-center justify-center rounded-xl text-purple-600">
                    <Computer size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Counter</p>
                    <p className="text-lg font-bold text-slate-700">{token?.counter?.number || '...'}</p>
                  </div>
                </div>

                {/* Client Card */}
                <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-4 transition-all hover:shadow-md">
                  <div className="h-12 w-12 bg-blue-100 flex items-center justify-center rounded-xl text-blue-600">
                    <UserRound size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Client</p>
                    <p className="text-lg font-bold text-slate-700 truncate w-32">
                      {token?.user ? `${token.user.first_name} ${token.user.last_name}` : 'Loading...'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Selection Section */}
              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-600 ml-1 flex items-center gap-2">
                  <MessageSquare size={16} /> Reasoning for Redirection
                </label>
                <TextField
                  select
                  fullWidth
                  value={redirect_reason}
                  onChange={(e) => setRedirectReason(e.target.value)}
                  variant="outlined"
                  placeholder="Select a reason"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '16px',
                      backgroundColor: '#fcfcfd',
                      '& fieldset': { borderColor: '#e2e8f0' },
                      '&:hover fieldset': { borderColor: '#6366f1' },
                    }
                  }}
                >
                  <MenuItem value="" disabled>-- Select Reason --</MenuItem>
                  <MenuItem value="System Down">System Down</MenuItem>
                  <MenuItem value="Technical Error">Technical Error</MenuItem>
                  <MenuItem value="Other">Other Reason</MenuItem>
                </TextField>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => navigate.back()}
                  fullWidth
                  variant="text"
                  startIcon={<ArrowLeft size={18} />}
                  sx={{
                    color: '#64748b',
                    borderRadius: '16px',
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': { backgroundColor: '#f1f5f9' }
                  }}
                >
                  Go Back
                </Button>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disableElevation
                  sx={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                    borderRadius: '16px',
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    boxShadow: '0 10px 20px -5px rgba(79, 70, 229, 0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)',
                    },
                  }}
                >
                  Confirm Redirection
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </Fade>
    </div>
  )
}

export default Page
