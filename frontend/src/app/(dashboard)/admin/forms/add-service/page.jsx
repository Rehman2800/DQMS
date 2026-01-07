'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField } from '@mui/material'
import { Cog, Hash, FileText, Tag } from 'lucide-react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import axiosAuth from "@/lib/axios.js";

const CardAddService = () => {
  const navigate = useRouter();

  const [service, setService] = useState({})
  const [backendError, setBackendError] = useState({})


  const handleOnChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value
    })

    setBackendError({
      ...backendError,
      [e.target.name]: null
    })
  }


  const handleOnSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/create`, service)
      console.log('Response', res)

      if (res.data.status === true) {
        toast.success(res.data.message);
        navigate.push('/admin/dashboard/service')
      }

    } catch (error) {
      console.error('Error', error)

      if (error.response.data.status === false) {
        const field = error.response.data.error
        console.log('Field', field)
        setBackendError({
          code: Array.isArray(field?.code) ? field.code[0] : field?.code ?? null,
          name: Array.isArray(field?.name) ? field.name[0] : field?.name ?? null,
          description: Array.isArray(field?.description) ? field.description[0] : field?.description ?? null
        })

      }
    }
  }

  useEffect(() => {
    console.log('Backend Errors', backendError)
  }, [backendError])

  return (
    <div className="flex justify-center">
      <Card className="w-[700px] rounded-2xl shadow-xl border border-gray-200">
        {/* === Header === */}
        <div
          className="h-44 bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-700 flex items-center justify-center gap-3 rounded-t-2xl shadow-md">
          <div className="p-4 bg-white rounded-xl shadow-inner">
            <Cog size={38} className="text-blue-600" />
          </div>
          <h1 className="text-white text-3xl font-bold tracking-wide">Add Service</h1>
        </div>

        {/* === Form === */}
        <CardContent className="p-8">
          <form onSubmit={handleOnSubmit}>
            <div className="flex flex-col gap-6">

              {/* Service Code */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <Hash size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Service Code"
                  placeholder="e.g. S-101"
                  variant="outlined"
                  name={'code'}
                  onChange={handleOnChange}
                  error={Boolean(backendError?.code)}
                  helperText={backendError?.code}
                />
              </div>

              {/* Service Name */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-500 rounded-lg">
                  <Tag size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  label="Service Name"
                  placeholder="e.g. Token Issuance"
                  variant="outlined"
                  name={'name'}
                  error={Boolean(backendError.name)}
                  helperText={backendError.name}
                  onChange={handleOnChange}

                />
              </div>

              {/* Description */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500 rounded-lg self-start">
                  <FileText size={22} color="white" />
                </div>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Description"
                  name={'description'}
                  placeholder="Enter service details..."
                  variant="outlined"
                  onChange={handleOnChange}
                  error={Boolean(backendError?.description)}
                  helperText={backendError?.description}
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
                  variant="contained" type={'submit'}
                  sx={{
                    backgroundColor: '#2563eb',
                    '&:hover': { backgroundColor: '#1d4ed8' },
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

export default CardAddService
