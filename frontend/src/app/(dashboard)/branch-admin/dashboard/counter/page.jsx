'use client'

import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button, Switch } from '@mui/material'
import { Activity } from 'lucide-react'
import { Archive } from 'lucide-react'
import { ShieldX } from 'lucide-react'
import { Building2 } from 'lucide-react'
import React, { useState } from 'react'
import ArchiveCounter from '@/app/(dashboard)/branch-admin/dialog/ArchiveCounter'

function Page() {
  const data = [
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    },
    {
      counter_no: 1,
      service_agents: 3,
      services: 4,
      total_tokens: 53,
      total_wait_time: 500,
      avg_wait_time: 10,
      status: 'active'
    }
  ]

  const actions = [
    {
      label: 'Manage Counter', action: 'navigate', link: ''
    },
    {
      label: 'Archive Counter', action: 'dialog', link: ''
    }
  ]

  const [openDialog, setOpenDialog] = useState(false);
  const [dialogLabel, setDialogLabel] = useState();

  const handleDialog = (open, label) => {
    setOpenDialog(open);
    setDialogLabel(label);
  }

  const closeDialog = () => {
    setOpenDialog(false);
    setDialogLabel('');
  }

  return (
    <div>
      <div className='my-5 flex justify-between'>
        <CustomCard color='blue' heading='Total Counters' icon={Building2} number='3'></CustomCard>
        <CustomCard color='green' heading='Active Counters' icon={Activity} number='3'></CustomCard>
        <CustomCard color='red' heading='Inactive Counters' icon={ShieldX} number='3'></CustomCard>
        <CustomCard color='grey' heading='Archived Counters' icon={Archive} number='3'></CustomCard>
      </div>

      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />

        <Button variant='contained' color='info'>
          Add Counter
        </Button>
      </div>

      <h1 className='my-10'>List of Counters</h1>

      <div>
        <Table
          column_name={[
            '#',
            'Counter No',
            'Service Agents',
            'Services',
            'Total Tokens',
            'Total wait time',
            'Avg wait time',
            'Status',
            'Actions'
          ]}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {openDialog && dialogLabel === 'Archive Counter' && (
          <ArchiveCounter open={openDialog} onClose={closeDialog} />
        )}
      </div>
    </div>
  )
}

export default Page
