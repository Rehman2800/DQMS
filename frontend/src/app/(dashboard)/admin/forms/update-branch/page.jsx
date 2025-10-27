'use client'

import dynamic from 'next/dynamic'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { TextField, Button } from '@mui/material'
import { Wrench } from 'lucide-react'
import 'react-phone-input-2/lib/style.css'

// Import react-phone-input-2 dynamically (to avoid SSR issues)
const PhoneInput = dynamic(() => import('react-phone-input-2'), { ssr: false })

const CardUser = () => {
  return (
    <div className='flex justify-center py-10'>
      <Card className='w-[900px] shadow-lg rounded-2xl overflow-hidden'>
        {/* Header */}
        <div className='h-48 bg-gradient-to-r from-blue-600 to-blue-800 flex flex-col items-center justify-center text-center shadow-md'>
          <div className='flex items-center space-x-3'>
            <span className='p-3 bg-white rounded-xl shadow-sm'>
              <Wrench size={36} className='text-blue-700' />
            </span>
            <h1 className='text-white text-3xl font-semibold'>Update Branch</h1>
          </div>
          <p className='text-blue-100 mt-2 text-sm tracking-wide'>Create a new branch and configure its details</p>
        </div>

        {/* Form */}
        <CardContent className='p-8 bg-gray-50'>
          <form className='space-y-6'>
            <TextField fullWidth label='Branch Code' placeholder='Enter unique branch code' variant='outlined' />

            <TextField fullWidth label='Email' type='email' placeholder='example@domain.com' variant='outlined' />

            {/* Modern Phone Input */}
            <div>
              <label className='block mb-2 text-gray-700 text-sm font-medium'>Phone Number</label>
              <PhoneInput
                country={'pk'}
                inputStyle={{
                  width: '100%',
                  height: '56px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  border: '1px solid #cbd5e1'
                }}
                buttonStyle={{
                  border: 'none',
                  background: 'transparent'
                }}
                containerClass='phone-input-container'
                placeholder='300 1234567'
              />
            </div>

            <div className='flex justify-end gap-3 pt-4'>
              <Button variant='outlined' color='secondary'>
                Cancel
              </Button>
              <Button variant='contained' color='primary'>
                Save
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardUser
