'use client'

import * as React from 'react'
import {useEffect, useState} from 'react'
import {useRouter} from 'next/navigation'
import {toast} from 'sonner'

// UI Components
import {Card, CardContent, Button, TextField, Grid, Box, Typography, Skeleton} from '@mui/material'
import {Cog, Hash, Tag, FileText, PlusCircle} from 'lucide-react'

// Hooks & Libs
import axiosAuth from "@/lib/axios.js"
import {useLoader} from "@/context/LoaderContext.js"

const CardAddService = () => {
  const {setLoading} = useLoader()
  const navigate = useRouter()

  const [service, setService] = useState({
    name: '',
    description: '',
    code: ''
  })
  const [backendError, setBackendError] = useState({})


  const getNewServiceCode = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/new/code`)

      setService(prev => ({...prev, code: res.data.serviceCode}))
    } catch (e) {
      console.error("Error fetching code:", e)
      toast.error("Could not generate service code")
    }
  }

  useEffect(() => {
    getNewServiceCode()
  }, [])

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
      setLoading(true)
      const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/service`, service)
      if (res.data.status === true) {
        toast.success(res.data.message)
        setLoading(true)
        navigate.push('/admin/dashboard/service')
      }
    } catch (error) {
      if (error.response?.data?.status === false) {
        const field = error.response.data.error
        setBackendError({
          name: Array.isArray(field?.name) ? field.name[0] : field?.name,
          description: Array.isArray(field?.description) ? field.description[0] : field?.description
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex justify-center p-5'>
      <Card className='w-[850px] shadow-2xl border-t-4 border-blue-600 rounded-xl'>

        {/* === Header (Matched to Modern Reference) === */}
        <div className='h-32 bg-blue-600 flex items-center px-10 border-b'>
          <div className='p-3 bg-blue-400 rounded-lg shadow-lg mr-5 text-white'>
            <PlusCircle size={30}/>
          </div>
          <div>
            <h1 className='text-2xl font-bold text-white'>Add New Service</h1>
            <p className='text-blue-100 font-medium'>Create a new entry in the service catalog</p>
          </div>
        </div>

        <CardContent className='p-10'>
          <form onSubmit={handleOnSubmit}>

            {/* ROW 1: INFO CARDS (The "Code" is now here) */}
            <Grid container spacing={3} className='mb-10'>
              <Grid item xs={6}>
                <Box className='p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-center'>
                  <Hash size={32} className='text-blue-600 mr-4'/>
                  <div>
                    <p className='text-xs font-bold text-blue-600 uppercase tracking-tighter'>Service Code</p>
                    <p className='text-lg font-bold text-gray-800'>
                      {service.code || (<Skeleton height={30} width='100%'/>)}
                    </p>
                  </div>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box className='p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center'>
                  <Tag size={32} className='text-emerald-600 mr-4'/>
                  <div>
                    <p className='text-xs font-bold text-emerald-600 uppercase tracking-tighter'>Live Preview</p>
                    <p className='text-lg font-bold text-gray-800 truncate'>
                      {service.name || 'Service Name'}
                    </p>
                  </div>
                </Box>
              </Grid>
            </Grid>

            {/* ROW 2: INPUT FIELDS */}
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Service Name"
                  placeholder="e.g. Token Issuance"
                  name="name"
                  value={service.name}
                  onChange={handleOnChange}
                  error={Boolean(backendError?.name)}
                  helperText={backendError?.name}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Description"
                  name="description"
                  placeholder="Enter service details..."
                  value={service.description}
                  onChange={handleOnChange}
                  error={Boolean(backendError?.description)}
                  helperText={backendError?.description}
                />
              </Grid>
            </Grid>

            {/* ACTIONS */}
            <div className='mt-10 pt-6 border-t flex justify-end gap-3'>
              <Button
                onClick={() => navigate.back()}
                variant='outlined'
                color="inherit"
                sx={{px: 4, borderRadius: '8px'}}
              >
                Cancel
              </Button>
              <Button
                type='submit'
                variant='contained'
                color="primary"
                sx={{
                  px: 6,
                  py: 1.5,
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  backgroundColor: '#2563eb'
                }}
              >
                Save Service
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardAddService
