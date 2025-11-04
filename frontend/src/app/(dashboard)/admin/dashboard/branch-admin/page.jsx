'use client'

import React, { useState } from 'react'
import { Button } from '@mui/material'
import { Cog, Activity, Building2, ShieldX, Search } from 'lucide-react'

import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import AssignBranch from '@/app/(dashboard)/admin/dialog/AssignBranch.jsx'
import ArchiveBranch from '@/app/(dashboard)/admin/dialog/ArchiveBranch.jsx'
import Link from 'next/link'
import AddBranchAdmin from '@/app/(dashboard)/branch-admin/dialog/AddBranchAdmin.jsx'

const Page = () => {

  const data = [
    { name: 'Rehman', email: 'rehman@example.com', city: 'Lahore', assigned_branch: 'Defence Branch', status: 'active' },
    { name: 'Ali', email: 'ali@example.com', city: 'Karachi', assigned_branch: 'Gulshan Branch', status: 'inactive' },
    { name: 'Usman', email: 'usman@example.com', city: 'Islamabad', assigned_branch: 'Blue Area Branch', status: 'archive' }
  ]

  const actions = [
    { label: 'Assign Branch', action: 'navigate', link: '/admin/forms/assign-branch' },
    { label: 'Change Branch', action: 'navigate', link: '/admin/forms/change-branch' },
    { label: 'Archive Branch Admin', action: 'dialog' }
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

  const [searchUserDialog, setSearchUserDialog] = useState(false)
  const handleSearchUserDialog = () => {
    setSearchUserDialog(!searchUserDialog)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8'>
      {/* === Header Section === */}
      <div className='text-center mb-12'>
        <h1 className='text-4xl font-bold text-gray-800 mb-2 tracking-tight'>
          Manage Branch Admins
        </h1>
        <p className='text-gray-500'>
          Oversee, assign, and manage branch administrators efficiently
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10'>
        <CustomCard color='blue' heading='Total Branches' icon={Building2} number='12' />
        <CustomCard color='indigo' heading='Active Admins' icon={Cog} number='8' />
        <CustomCard color='green' heading='Inactive Admins' icon={Activity} number='4' />
        <CustomCard color='gray' heading='Archived Admins' icon={ShieldX} number='3' />
      </div>

      {/* === Search + Add Admin Section === */}
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10'>
        <div className='relative w-full sm:w-1/2'>
          <Search className='absolute left-3 top-2.5 text-gray-400' size={20} />
          <input
            type='text'
            placeholder='Search branch admins...'
            className='w-full h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
          />
        </div>

        <Button
          onClick={handleSearchUserDialog}
          variant='contained'
          color='info'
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
          Add Branch Admin
        </Button>

      </div>

      {/* === Table Section === */}
      <div className='bg-white rounded-2xl shadow-lg p-6 border border-gray-100'>
        <h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2'>
          <Cog size={22} className='text-blue-600' /> List of Branch Admins
        </h2>

        <Table
          column_name={['#', 'Name', 'Email', 'City', 'Assigned Branch', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {openDialog && dialogLabel === 'Archive Branch Admin' && (
          <ArchiveBranch open={openDialog} onClose={closeDialog} />
        )}
        {openDialog && dialogLabel === 'Assign Branch' && (
          <AssignBranch open={openDialog} onClose={closeDialog} />
        )}
      </div>
      <AddBranchAdmin open={searchUserDialog} onClose={handleSearchUserDialog} />
    </div>
  )
}

export default Page
