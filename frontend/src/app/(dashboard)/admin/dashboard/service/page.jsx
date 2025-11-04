'use client'

import React, { useState } from 'react'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import ArchiveService from '@/app/(dashboard)/admin/dialog/ArchiveService.jsx'

import { Button } from '@mui/material'
import { Cog, Activity, Archive, ShieldX, Search } from 'lucide-react'
import Link from 'next/link'

export default function Page() {
  const user = ['Admin', 'Branch Admin'];
  const data = [
    { code: 'Sr-200', name: 'Cash Deposit', assigned_branches: '10',status: 'active' },
    { code: 'Sr-201', name: 'Cash Withdraw', assigned_branches: '10', status: 'inactive' },
    { code: 'Sr-202', name: 'Currency Exchange', assigned_branches: '3', status: 'archive' }
  ]

  const actions = [
    { label: 'Edit Service', action: 'navigate', link: '/admin/forms/update-service' },
    { label: 'Archive Service', action: 'dialog' }
  ]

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
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8'>
      {/* Header Section */}
      <div className='text-center mb-12'>
        <h1 className='text-4xl font-bold text-gray-800 mb-2 tracking-tight'>
          Manage Services
        </h1>
        <p className='text-gray-500'>
          Monitor, edit, and organize your service offerings efficiently
        </p>
      </div>

      {/* Summary Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10'>
        <CustomCard color='blue' heading='Total Services' icon={Cog} number='3' />
        <CustomCard color='green' heading='Active Services' icon={Activity} number='3' />
        <CustomCard color='red' heading='Inactive Services' icon={ShieldX} number='3' />
        <CustomCard color='gray' heading='Archived Services' icon={Archive} number='3' />
      </div>

      {/* Search and Action Bar */}
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10'>
        <div className='relative w-full sm:w-1/2'>
          <Search className='absolute left-3 top-2.5 text-gray-400' size={20} />
          <input
            type='text'
            placeholder='Search services...'
            className='w-full h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
          />
        </div>

        <Link href={'/src/app/(dashboard)/admin/forms/add-service'} passHref>
          <Button
            variant='contained'
            color='primary'
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              px: 3,
              py: 1,
              background: 'linear-gradient(to right, #2563eb, #1e40af)',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
              '&:hover': {
                background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',
                boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)'
              }
            }}
          >
            + Add Service
          </Button>
        </Link>
      </div>

      {/* Table Section */}
      <div className='bg-white rounded-2xl shadow-lg p-6 border border-gray-100'>
        <h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2'>
          <Cog size={22} className='text-blue-600' /> List of Services
        </h2>

        <Table
          column_name={['#', 'Code', 'Name', 'Assigned Branches', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {openDialog && dialogLabel === 'Archive Service' && (
          <ArchiveService open={openDialog} onClose={closeDialog} />
        )}
      </div>
    </div>
  )
}
