// import Search from '@/app/my-components/Search'

import CardUser from '@/views/card-basic/CardUser'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { MapPin } from 'lucide-react'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'
import { Archive } from 'lucide-react'
import { ShieldX } from 'lucide-react'
import { Building2 } from 'lucide-react'
import React from 'react'

function Page() {
  const data = [
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      role: 'user',
      assigned_branch: '',
      status: 'active'
    },
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      role: 'Branch Admin',
      assigned_branch: 'Defence Branch',
      status: 'banned'
    },
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      role: 'Service Agent',
      assigned_branch: 'Shadman Baranch',
      status: 'archive'
    }
  ]

  return (
    <div>
      <div className='my-5 flex justify-between'>
        <CustomCard color='blue' heading='Total Users' icon={Cog} number='3'></CustomCard>
        <CustomCard color='blue' heading='Active Users' icon={Activity} number='3'></CustomCard>
        <CustomCard color='blue' heading='Banned Users' icon={ShieldX} number='3'></CustomCard>
        <CustomCard color='green' heading='Cities' icon={MapPin} number='3'></CustomCard>
      </div>

      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />
      </div>

      <h1 className='my-10'>List of Users</h1>

      <div>
        <Table
          column_name={['#', 'Name', 'Email', 'City', 'Role', 'Assigned Branch', 'Status', 'Actions']}
          table_data={data}
          actions={['Make branch Admin', 'Make Service Agent', 'View Profile']}
        />
      </div>
    </div>
  )
}

export default Page
