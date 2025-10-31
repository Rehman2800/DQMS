'use client'

import React, { useState } from 'react'
import Table from '@/views/dashboard/Table'
import CancelToken from '@/app/(dashboard)/branch-admin/dialog/CancelToken'
import { Button } from '@mui/material'
import CustomCard from '@/views/card-basic/CustomCard'
import { Activity, ShieldX, Cog } from 'lucide-react'

const Page = () => {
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

  const actions = [
    { label: 'Redirect Token', action: 'navigate', link: '/branch-admin/pages/redirect-token' },
    { label: 'Cancel Token', action: 'dialog' }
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
          <h1 className='text-3xl font-bold tracking-wide'>Redirected Tokens Today</h1>

        </div>
      </div>

      {/* Optional Stats Cards */}
      <div className='flex flex-wrap justify-between gap-6 mb-12'>
        <CustomCard color='blue' heading='Total Tokens' icon={Cog} number='10' />
        <CustomCard color='purple' heading='Tokens Redirected' icon={Activity} number='7' />
        <CustomCard color='red' heading='Cancelled Tokens' icon={ShieldX} number='3' />
      </div>

      {/* Search Box */}
      <div className='bg-white w-full rounded-2xl shadow-md p-4 mb-6'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-30 rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />
      </div>

      {/* Table */}
      <div className='bg-white rounded-2xl shadow-md p-6'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>Tokens List</h3>
        <Table
          column_name={['#', 'Name', 'Token Number', 'Service', 'Counter No', 'Agent', 'Redirect Reason', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {/* Dialog */}
        {openDialog && dialogLabel === 'Cancel Token' && (
          <CancelToken open={openDialog} onClose={closeDialog} />
        )}
      </div>
    </div>
  )
}

export default Page
