'use client'

import React, { useState } from 'react'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Cog, Activity, ShieldX } from 'lucide-react'
import MarkInactive from '@/app/(dashboard)/branch-admin/dialog/MarkInactive'
import RemoveService from '@/app/(dashboard)/branch-admin/dialog/RemoveService'
import { Button } from '@mui/material'

const ManageCounterPage = () => {
  const data = [
    {
      service_code: 'SR-100',
      service_name: 'Cash Deposit',
      avg_wait_time: '34',
      status: 'Active'
    },
    {
      service_code: 'SR-200',
      service_name: 'Utility Bill Payment',
      avg_wait_time: '28',
      status: 'Inactive'
    }
  ]

  const actions = [
    { label: 'Mark Inactive', action: 'dialog' },
    { label: 'Remove Service', action: 'dialog' }
  ]

  const [openDialog, setOpenDialog] = useState(false)
  const [dialogLabel, setDialogLabel] = useState('')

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
      <div className='bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 text-white p-8 rounded-2xl shadow-lg mb-10 flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold tracking-wide'>Manage Counter</h1>
          <p className='text-lg mt-1 opacity-90'>
            Counter <span className='font-semibold'>#1</span> — Assigned Agents: <span className='font-semibold'>Ali, Asif</span>
          </p>
        </div>

        <div className='flex gap-3'>
          <Button
            variant='contained'
            color='error'
            sx={{
              borderRadius: '12px',
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Close Booking
          </Button>
          <Button
            variant='contained'
            color='warning'
            sx={{
              borderRadius: '12px',
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Close Counter
          </Button>
        </div>
      </div>

      {/* Statistic Cards */}
      <div className='flex flex-wrap justify-between gap-6 mb-12'>
        <CustomCard color='blue' heading='Total Services' icon={Cog} number='3' />
        <CustomCard color='green' heading='Active Services' icon={Activity} number='2' />
        <CustomCard color='red' heading='Inactive Services' icon={ShieldX} number='1' />
      </div>

      {/* Services Table */}
      <div className='bg-white rounded-2xl shadow-md p-6'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>Services on This Counter</h3>
        <Table
          column_name={['#', 'Service Code', 'Service Name', 'Avg Wait Time (min)', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {/* Dialogs */}
        {openDialog && dialogLabel === 'Mark Inactive' && (
          <MarkInactive open={openDialog} onClose={closeDialog} />
        )}

        {openDialog && dialogLabel === 'Remove Service' && (
          <RemoveService open={openDialog} onClose={closeDialog} />
        )}
      </div>
    </div>
  )
}

export default ManageCounterPage
