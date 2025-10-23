// import Search from '@/app/my-components/Search'

import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'
import { ShieldX } from 'lucide-react'

import React from 'react'

function Page() {
  const data = [
    {
      service_code: 'Sr-100',
      service_name: 'Cash Deposit',
      avg_wait_time: '34',
      status: 'active'
    }
  ]

  const actions = [
    {
      label: 'Mark Inactive',
      type: 'dialog',
      onClick: 'onclick()'
    }
  ]

  return (
    <div>
      <h1 className='my-10'>Counter 1</h1>
      <h2>Assigned Agents: Ali, Asif</h2>

      <div className='my-5 flex justify-between'>
        <CustomCard color='blue' heading='Total Services' icon={Cog} number='3'></CustomCard>
        <CustomCard color='green' heading='Active Services' icon={Activity} number='3'></CustomCard>
        <CustomCard color='red' heading='Inactive Services' icon={ShieldX} number='3'></CustomCard>
      </div>

      <div className='mt-12'>
        <Table
          column_name={['#', 'Service Code', 'Service Name', 'Avg wait time', 'Status', 'Actions']}
          table_data={data}
          actions={['Mark inactive', 'Archive Service']}
        />
      </div>
    </div>
  )
}

export default Page
