'use client'

import React, { useState } from 'react'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { Cog, Activity, Clock } from 'lucide-react'
import RemoveService from '@/app/(dashboard)/branch-admin/dialog/RemoveService'
import MarkServiceInactive from '@/app/(dashboard)/branch-admin/service/dialog/MarkServiceInactive.jsx'

const ManageServicePage = () => {
  // Sample data
  const data = [
    {
      counter_number: '1',
      total_service: '2',
      avg_wait_time: '34',
      status: 'active'
    },
    {
      counter_number: '2',
      total_service: '3',
      avg_wait_time: '40',
      status: 'inactive'
    }
  ]

  // Actions for table
  const actions = [
    { label: 'Mark Inactive', action: 'dialog' },
    { label: 'Remove Service', action: 'dialog' }
  ]

  // Dialog states
  const [openDialog, setOpenDialog] = useState(false)
  const [dialogLabel, setDialogLabel] = useState()

  const handleDialog = (open, label) => {
    setOpenDialog(open)
    setDialogLabel(label)
  }

  const closeDialog = () => {
    setOpenDialog(false)
    setDialogLabel('')
  }

  return (
    <div className='p-8'>
      {/* Page Header */}
      <div className='mb-10 text-center'>
        <h1 className='text-4xl font-bold text-gray-800 tracking-tight mb-2'>
          Manage Service
        </h1>
        <p className='text-gray-500 text-lg'>
          Monitor and manage counters offering this service
        </p>
      </div>

      {/* Service Info */}
      <div className='bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 p-6 rounded-xl text-white shadow-lg mb-10'>
        <h2 className='text-2xl font-semibold'>Service: Cash Deposit</h2>
        <p className='text-lg opacity-90 mt-1'>Code: SR-100</p>
      </div>

      {/* Statistic Cards */}
      <div className='flex flex-wrap justify-between gap-6 mb-12'>
        <CustomCard
          color='blue'
          heading='Total Counters'
          icon={Cog}
          number='3'
        />
        <CustomCard
          color='green'
          heading='Service Offered on Counters'
          icon={Activity}
          number='3'
        />
        <CustomCard
          color='purple'
          heading='Average Wait Time (min)'
          icon={Clock}
          number='37'
        />
      </div>

      {/* Counter Table */}
      <div className='bg-white rounded-2xl shadow-md p-6'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>
          Counters List
        </h3>
        <Table
          column_name={[
            '#',
            'Counter Number',
            'Total Services',
            'Avg Wait Time (min)',
            'Status',
            'Actions'
          ]}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {openDialog && dialogLabel === 'Mark Inactive' && (
          <MarkServiceInactive open={openDialog} onClose={closeDialog} />
        )}

        {openDialog && dialogLabel === 'Remove Service' && (
          <RemoveService open={openDialog} onClose={closeDialog} />
        )}

      </div>
    </div>
  )
}

export default ManageServicePage
