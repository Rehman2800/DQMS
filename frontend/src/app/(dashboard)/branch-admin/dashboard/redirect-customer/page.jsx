// import Search from '@/app/my-components/Search'

import CardUser from '@/views/card-basic/CardUser'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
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
      token_number: '1',
      service: 'Cash Deposit',
      counter_number: '3',
      agent: 'Kamran',
      redirect_reason: 'System down'
    }
  ]

  return (
    <div>
      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />
      </div>

      <h1 className='my-10'>List of Service Agents</h1>

      <div>
        <Table
          column_name={['#', 'Name', 'Token Number', 'Service', 'Counter No', 'Agent', 'Redirect Reason', 'Actions']}
          table_data={data}
          actions={['Redirect Token', 'Cancel Token']}
        />
      </div>
    </div>
  )
}

export default Page
