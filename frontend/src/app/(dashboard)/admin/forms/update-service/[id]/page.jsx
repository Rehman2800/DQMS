// MUI Imports
'use client'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField } from '@mui/material'
import { Wrench, Settings } from 'lucide-react'
import * as React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";

const CardUser = () => {
  const params = useParams()
  const id = params.id
  const navigate = useRouter()


  const [service, setService] = useState({})
  const getService = async () => {
    const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/service/${id}`)
    console.log(res)
    setService(res.data.service)
  }

  useEffect(() => {
    getService()
  }, [])

  useEffect(() => {
    console.log(service)
  }, [service])

  const [updateService, setUpdateService] = useState({})
  useEffect(() => {
    if (service) {
      setUpdateService({
        name: service.name || '',
        description: service.description || ''
      })
    }
  }, [service])

  const [flag, setFlag] = useState(false)
  const handleOnChange = (e) => {
    setUpdateService({
      ...updateService,
      [e.target.name]: e.target.value
    })

    setFlag(true)
  }

  const handleOnSubmit = async (e) => {
    try {
      e.preventDefault()
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/service/${id}`, updateService)
      if (res.data.status) {
        toast.success(res.data.message);
        navigate.push('/admin/dashboard/service')
      }
    } catch(error) {
      console.error(error);
    }
  }

  return (
    <div className="flex justify-center">
      <Card className="w-[900px]">
        <div
          className="h-48 bg-gradient-to-r from-purple-600 to-purple-800 flex items-center justify-center px-8 rounded-t-lg rounded-b-none shadow-md">
          <span className="p-3 mr-2 bg-white border-10 border-purple-200 rounded-lg">
            <Wrench size={35} className="text-blue-700" />
          </span>
          <h1 className="text-white text-3xl font-semibold">Update Service</h1>
        </div>

        <CardContent className="relative">
          <form onSubmit={handleOnSubmit}>
            <div className="w-full h-25 p-5 bg-gray-100 rounded-lg flex justify-start items-center">
              <div className="p-5 bg-purple-500 rounded-lg flex justify-center items-center">
                <Settings size={30} color="white" />
              </div>
              <div className="flex flex-col ml-3">
                <span className="text-purple-800">Service Code</span>
                <span className="text-2xl font-bold text-purple-600">{service.code}</span>
              </div>
            </div>

            <div className="w-full mt-5 mb-4">
              <TextField
                fullWidth
                type="text"
                label="Name"
                value={updateService.name || ''}
                name={'name'}
                onChange={handleOnChange}
                placeholder="service name"
                InputLabelProps={{ shrink: true }}
              />
            </div>

            <div className="mt-5 mb-4">
              <TextField
                fullWidth
                multiline
                label="Description"
                InputLabelProps={{ shrink: true }}
                value={updateService.description || ''}
                name={'description'}
                onChange={handleOnChange}
                placeholder="Enter branch description..."
                variant="outlined"
                maxRows={8}
              />
            </div>

            <div className="flex justify-center gap-3 mt-6">
              <Button onClick={()=>navigate.back()} variant="outlined" color="secondary">
                Cancel
              </Button>
              <Button type={'submit'} disabled={!flag} variant="contained"
                      color="primary">
                Update
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardUser
