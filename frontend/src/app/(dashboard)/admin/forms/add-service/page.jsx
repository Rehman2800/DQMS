// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Building2 } from 'lucide-react'
import { Button, TextField } from '@mui/material'
import { Cog } from 'lucide-react'

const CardUser = () => {
  return (
    <div className='flex justify-center'>
      <Card className='w-[900px]'>
        <div className='h-48 bg-gradient-to-r from-purple-600 to-purple-800 flex items-center justify-center px-8 rounded-t-lg rounded-b-none shadow-md'>
          <span className='p-3 mr-2 bg-white border-10 border-purple-200 rounded-lg'>
            <Cog size={35} className='text-blue-700' />
          </span>
          <h1 className='text-white text-3xl font-semibold'>Add Service</h1>
        </div>

        <CardContent className='relative'>
          <form action='#'>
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
