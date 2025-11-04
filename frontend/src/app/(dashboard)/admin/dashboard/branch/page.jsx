'use client'

import React, { useState } from 'react'
import { Button } from '@mui/material'
import { Building2, Activity, ShieldX, Archive, Search } from 'lucide-react'
import Link from 'next/link'

import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import ArchiveBranch from '@/app/(dashboard)/admin/dialog/ArchiveBranch.jsx'

export default function Page() {
  const data = [
    {
      branch_code: 'B-200',
      name: 'Defence Branch',
      city: 'Lahore',
      branch_admin: 'Rehman',
      total_counter: 10,
      status: 'active'
    },
    {
      branch_code: 'B-201',
      name: 'Gulshan Branch',
      city: 'Karachi',
      branch_admin: 'Basharat',
      total_counter: 8,
      status: 'active'
    },
    {
      branch_code: 'B-202',
      name: 'Blue Area Branch',
      city: 'Islamabad',
      branch_admin: 'Usman',
      total_counter: 12,
      status: 'archive'
    },
    {
      branch_code: 'B-203',
      name: 'Shadman Branch',
      city: 'Lahore',
      branch_admin: 'Ali',
      total_counter: 6,
      status: 'inactive'
    }
  ]

  const actions = [
    { label: 'Edit Branch', action: 'navigate', link: '/admin/forms/update-branch' },
    { label: 'Archive Branch', action: 'dialog' }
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
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8'>
      {/* === Header Section === */}
      <div className='text-center mb-12'>
        <h1 className='text-4xl font-bold text-gray-800 mb-2 tracking-tight'>
          Manage Branches
        </h1>
        <p className='text-gray-500'>
          Oversee all branches, monitor their status, and perform quick actions
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10'>
        <CustomCard color='blue' heading='Total Branches' icon={Building2} number='12' />
        <CustomCard color='green' heading='Active Branches' icon={Activity} number='8' />
        <CustomCard color='red' heading='Inactive Branches' icon={ShieldX} number='3' />
        <CustomCard color='gray' heading='Archived Branches' icon={Archive} number='1' />
      </div>

      {/* === Search + Add Button Section === */}
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10'>
        <div className='relative w-full sm:w-1/2'>
          <Search className='absolute left-3 top-2.5 text-gray-400' size={20} />
          <input
            type='text'
            placeholder='Search branches...'
            className='w-full h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
          />
        </div>

        <Link href='/src/app/(dashboard)/admin/forms/add-branch' passHref>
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
            + Add Branch
          </Button>
        </Link>
      </div>

      {/* === Table Section === */}
      <div className='bg-white rounded-2xl shadow-lg p-6 border border-gray-100'>
        <h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2'>
          <Building2 size={22} className='text-blue-600' /> List of Branches
        </h2>

        <Table
          column_name={[
            '#',
            'Branch Code',
            'Name',
            'City',
            'Branch Admin',
            'Total Counters',
            'Status',
            'Actions'
          ]}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {openDialog && dialogLabel === 'Archive Branch' && (
          <ArchiveBranch open={openDialog} onClose={closeDialog} />
        )}
      </div>
    </div>
  )
}
