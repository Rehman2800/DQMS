// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField } from '@mui/material'
import { Cog } from 'lucide-react'
import { MonitorDot } from 'lucide-react'
import { UserRoundPlus } from 'lucide-react'

const CardUser = () => {
  return (
    <div className='flex justify-center'>
      <Card className='w-[900px]'>
        <div className='h-48 bg-gradient-to-r from-purple-600 to-purple-800 flex items-center justify-center px-8 rounded-t-lg rounded-b-none shadow-md'>
          <span className='p-3 mr-2 bg-white border-10 border-purple-200 rounded-lg'>
            <MonitorDot size={35} className='text-blue-700' />
          </span>
          <h1 className='text-white text-3xl font-semibold'>Add Counter</h1>
        </div>

        <CardContent className='relative'>
          <form action='#'>
            <div className='w-full my-5 h-25 p-5 bg-gray-100 rounded-lg flex justify-start items-center'>
              <div className='p-5 bg-blue-500 rounded-lg flex justify-center items-center'>
                <UserRoundPlus size={30} color='white' />
              </div>
              <div className='flex flex-col ml-3'>
                <span className='text-blue-800'>User</span>
                <span className='text-2xl font-bold text-blue-600'>Ali</span>
              </div>
            </div>
            <div className='flex justify-between'>
              <div className='w-full mt-5 mb-4 mr-5'>
                <TextField fullWidth type='text' label='Service Code' placeholder='e.g S-100' />
              </div>

              <div className='w-full mt-5 mb-4'>
                <TextField fullWidth type='text' label='Name' placeholder='service name' />
              </div>
            </div>

            <div className='mt-5 mb-4'>
              <TextField
                fullWidth
                multiline
                label='Description'
                placeholder='Enter branch description...'
                variant='outlined'
                maxRows={8} // Optional: limit how tall it can get
              />
            </div>

            <div className='flex justify-center gap-3 mt-6'>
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
