'use client';

import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { Cog, Activity } from 'lucide-react'
import React, { useState } from 'react'
import AssignBranch from '@/app/(dashboard)/admin/dialog/AssignBranch'
import ArchiveBranch from '@/app/(dashboard)/admin/dialog/ArchiveBranch' // optional if using another dialog

function Page() {
  const data = [
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      assigned_branch: 'Defence Branch',
      status: 'active'
    },
    {
      name: 'Ali',
      email: 'ali@example.com',
      city: 'Karachi',
      assigned_branch: 'Gulshan Branch',
      status: 'inactive'
    },
    {
      name: 'Usman',
      email: 'usman@example.com',
      city: 'Islamabad',
      assigned_branch: 'Blue Area Branch',
      status: 'archive'
    }
  ]

  const actions = [
    { label: 'Assign Branch', action: 'navigate', link: '/admin/forms/assign-branch' },
    { label: 'Change Branch', action: 'navigate', link: '/admin/forms/change-branch' },
    { label: 'Archive Branch Admin', action: 'dialog' },
  ]

  // 🧠 States to track which dialog to show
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
    <div>
      {/* === Cards === */}
      <div className='my-5 flex justify-between'>
        <CustomCard color='blue' heading='Total Active Branches' icon={Cog} number='3' />
        <CustomCard color='blue' heading='Total Branch Admins' icon={Cog} number='3' />
        <CustomCard color='green' heading='Archived Branch Admins' icon={Activity} number='3' />
      </div>

      {/* === Search + Add Button === */}
      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />
        <Button variant='contained' color='info'>
          Add Branch Admin
        </Button>
      </div>

      {/* === Table === */}
      <h1 className='my-10 font-semibold text-lg'>List of Branch Admin</h1>
      <Table
        column_name={['#', 'Name', 'Email', 'City', 'Assigned Branch', 'Status', 'Actions']}
        table_data={data}
        actions={actions}
        handleDialog={handleDialog}
      />

      {openDialog && dialogLabel === 'Archive Branch Admin' && (
        <ArchiveBranch open={openDialog} onClose={closeDialog} />
      )}
    </div>
  )
}

export default Page
