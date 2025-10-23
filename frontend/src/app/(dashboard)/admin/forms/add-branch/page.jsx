// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Building2 } from 'lucide-react'
import { TextField } from '@mui/material'

const CardUser = () => {
  return (
    <div className='flex justify-center'>
      <Card className='w-[900px]'>
        <div className='h-48 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center px-8 rounded-t-lg rounded-b-none shadow-md'>
          <span className='p-3 mr-2 bg-white border-10 border-blue-200 rounded-lg'>
            <Building2 size={35} className='text-blue-700' />
          </span>
          <h1 className='text-white text-3xl font-semibold'>Add Branch</h1>
        </div>

        <CardContent className='relative'>
          <form action='#'>
            <div className='mt-5 mb-4'>
              <TextField fullWidth type='text' label='Branch Code' placeholder='' />
            </div>

            <div className='mt-5 mb-4'>
              <TextField fullWidth type='email' label='Email' placeholder='branch email...' />
            </div>

            <div className='mt-5 mb-4'>
              <TextField fullWidth type='text' label='Phone Number' placeholder='' />
            </div>

            <div className='mt-5 mb-4'>
              <TextField fullWidth type='text' label='Phone Number' placeholder='' />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardUser
