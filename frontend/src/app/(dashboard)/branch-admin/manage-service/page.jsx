// import Search from '@/app/my-components/Search'

import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'

import React from 'react'

function Page() {
  const data = [
    {
      counter_number: '1',
      total_service: '2',
      avg_wait_time: '34',
      status: 'active'
    }
  ]

  return (
    <div>
      <h1 className='my-10'>
        Sr-100 <br />
        Cash Deposit Service
      </h1>

      <div className='my-5 flex justify-between'>
        <CustomCard color='blue' heading='Total Counters' icon={Cog} number='3'></CustomCard>
        <CustomCard color='green' heading='Service offered on counter' icon={Activity} number='3'></CustomCard>
      </div>

      <div className='mt-12'>
        <Table
          column_name={['#', 'Counter Number', 'Total Services', 'Avg Wait Time of Service (min)', 'Status', 'Actions']}
          table_data={data}
          actions={['Mark inactive', 'Archive Service']}
        />
      </div>
    </div>
  )
}

export default Page
