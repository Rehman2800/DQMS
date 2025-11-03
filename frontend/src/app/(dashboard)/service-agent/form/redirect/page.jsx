'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, MenuItem } from '@mui/material'
import { MoveRight, UserRound, Computer, MessageSquare } from 'lucide-react'

const page = () => {
  return (
    <div className='flex justify-center'>
      <Card className='w-[700px] rounded-2xl shadow-xl border border-gray-200'>
        {/* Header */}
        <div className='h-44 bg-purple-600 flex items-center justify-center gap-3 rounded-t-2xl shadow-md'>
          <div className='p-4 bg-white rounded-xl shadow-inner'>
            <MoveRight size={38} className='text-indigo-600' />
          </div>
          <h1 className='text-white text-3xl font-bold tracking-wide'>Redirect Customer</h1>
        </div>

        {/* Form */}
        <CardContent className='p-8'>
          <form action='#'>
            <div className='flex flex-col gap-6'>

              {/* Branch Name */}
              <div className='flex items-center gap-3'>
                <div className='p-3 bg-purple-500 rounded-lg'>
                  <Computer  size={22} color='white' />
                </div>
                <TextField
                  fullWidth
                  label='Counter Number'
                  variant='outlined'
                  InputProps={{
                    readOnly: true,
                  }}
                  value='2'
                />
              </div>

              {/* Select Agent */}
              <div className='flex items-center gap-3'>
                <div className='p-3 bg-blue-500 rounded-lg'>
                  <UserRound size={22} color='white' />
                </div>
                <TextField
                  fullWidth
                  label='Service Agent'
                  variant='outlined'
                  InputProps={{
                    readOnly: true,
                  }}
                  value='Ali'
                >
                </TextField>
              </div>

              {/* Select Counter */}
              <div className='flex items-center gap-3'>
                <div className='p-3 bg-green-500 rounded-lg'>
                  <MessageSquare size={22} color='white' />
                </div>
                <TextField
                  select
                  fullWidth
                  label='Select Reason'
                  defaultValue=''
                  variant='outlined'
                >
                  <MenuItem value=''>-- Select Reason --</MenuItem>
                  <MenuItem value='1'>System down</MenuItem>
                  <MenuItem value='2'>Technical Error</MenuItem>
                  <MenuItem value='3'>Other</MenuItem>
                </TextField>
              </div>



              {/* Buttons */}
              <div className='flex justify-center gap-4 mt-4'>
                <Button
                  variant='outlined'
                  color='secondary'
                  sx={{
                    borderRadius: '12px',
                    px: 4,
                    py: 1,
                    textTransform: 'none',
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant='contained'
                  sx={{
                    backgroundColor: '#4f46e5',
                    '&:hover': { backgroundColor: '#4338ca' },
                    borderRadius: '12px',
                    px: 4,
                    py: 1,
                    textTransform: 'none',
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
