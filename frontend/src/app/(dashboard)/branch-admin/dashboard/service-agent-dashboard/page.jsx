'use client'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'
import React, { useState } from 'react'
import RemoveAgent from '@/app/(dashboard)/branch-admin/dialog/RemoveAgent'
import ArchiveAgent from '@/app/(dashboard)/branch-admin/dialog/ArchiveAgent'

function Page() {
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
      label: 'Assign Counter', action: 'navigate', link: ''
    },
    {
      label: 'Change Counter', action: 'dialog',
    },
    {
      label: 'Remove as Agent', action: 'dialog',
    },
    {
      label: 'Archive Agent', action: 'dialog',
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
        <CustomCard color='blue' heading='Total Agents' icon={Cog} number='3'></CustomCard>
        <CustomCard color='blue' heading='Active Agents' icon={Cog} number='3'></CustomCard>
        <CustomCard color='green' heading='Archived Agents' icon={Activity} number='3'></CustomCard>
      </div>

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

      <h1 className='my-10'>List of Service Agents</h1>

      <div>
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
    </div>
  )
}

export default Page
