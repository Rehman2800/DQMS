'use client'

import React, { useState } from 'react'
import { Button } from '@mui/material'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Cog, Activity, Search } from 'lucide-react'
import RemoveAgent from '@/app/(dashboard)/branch-admin/dialog/RemoveAgent'
import ArchiveAgent from '@/app/(dashboard)/branch-admin/dialog/ArchiveAgent'
import AddServiceAgent from '@/app/(dashboard)/branch-admin/dialog/AddServiceAgent.jsx'

export default function Page() {
  const data = [
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      assigned_counter: '1',
      status: 'active'
    },
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      assigned_counter: '1',
      status: 'inactive'
    },
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      assigned_counter: '1',
      status: 'archive'
    }
  ]

  const actions = [
    {
      label: 'Assign Counter', action: 'navigate', link: '/branch-admin/form/assign-counter'
    },
    {
      label: 'Change Counter', action: 'navigate', link: '/branch-admin/form/change-counter'
    },
    {
      label: 'Remove as Agent', action: 'dialog'
    },
    {
      label: 'Archive Agent', action: 'dialog'
    }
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
          Redirected Tokens Dashboard
        </h1>
        <p className='text-gray-500'>
          Overview of all service agents and redirection activities
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10'>
        <CustomCard color='purple' heading='Total Agents' icon={Cog} number='3' />
        <CustomCard color='green' heading='Active Agents' icon={Cog} number='2' />
        <CustomCard color='gray' heading='Archived Agents' icon={Activity} number='1' />
      </div>

      {/* === Search + Add Button Section === */}
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10'>
        <div className='relative w-full sm:w-1/2'>
          <Search className='absolute left-3 top-2.5 text-gray-400' size={20} />
          <input
            type='text'
            placeholder='Search agents...'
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
          Add Service Agent
        </Button>
      </div>

      {/* === Table Section === */}
      <div className='bg-white rounded-2xl shadow-lg p-6 border border-gray-100'>
        <h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2'>
          <Cog size={22} className='text-blue-600' /> List of Service Agents
        </h2>

        <Table
          column_name={['#', 'Name', 'Email', 'City', 'Assigned Counter No', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {openDialog && dialogLabel === 'Remove as Agent' && (
          <RemoveAgent open={openDialog} onClose={closeDialog} />
        )}

        {openDialog && dialogLabel === 'Archive Agent' && (
          <ArchiveAgent open={openDialog} onClose={closeDialog} />
        )}
      </div>

      {/* === Search User Dialog === */}
      <AddServiceAgent open={searchUserDialog} onClose={handleSearchUserDialog} />

    </div>
  )
}
