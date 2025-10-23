// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField } from '@mui/material'
import { Cog } from 'lucide-react'
import { Wrench } from 'lucide-react'

const CardUser = () => {
  return (
    <div className='flex justify-center'>
      <Card className='w-[900px]'>
        <div className='h-48 bg-gradient-to-r from-purple-600 to-purple-800 flex items-center justify-center px-8 rounded-t-lg rounded-b-none shadow-md'>
          <span className='p-3 mr-2 bg-white border-10 border-purple-200 rounded-lg'>
            <Wrench size={35} className='text-blue-700' />
          </span>
          <h1 className='text-white text-3xl font-semibold'>Update Service</h1>
        </div>

        <CardContent className='relative'>
          <form action='#'>
            <div className='w-full bolder mt-5 mb-4 mr-5'>Service Code</div>

            <div className='w-full mt-5 mb-4'>
              <TextField
                fullWidth
                type='text'
                defaultValue={'Cash Withdraw'}
                label='Name'
                placeholder='service name'
                InputLabelProps={{ shrink: true }}
              />
            </div>

            <div className='mt-5 mb-4'>
              <TextField
                fullWidth
                multiline
                defaultValue={
                  'The Cash Withdrawal Service allows customers to securely withdraw funds from their accounts at authorized branches or counters. It ensures quick, reliable, and hassle-free cash access with proper authentication and record tracking. Designed for efficiency, this service supports seamless transactions and enhances customer satisfaction through prompt and secure handling.'
                }
                label='Description'
                InputLabelProps={{ shrink: true }}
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
