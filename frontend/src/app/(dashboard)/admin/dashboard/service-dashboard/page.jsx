// import Search from '@/app/my-components/Search'
'use client'

import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'
import { Archive } from 'lucide-react'
import { ShieldX } from 'lucide-react'

import React, { useState } from 'react'
import ArchiveService from '@/app/(dashboard)/admin/dialog/ArchiveService' // optional if using another dialog

function Page() {
  const data = [
    {
      code: 'Sr-200',
      name: 'Cash Deposit',
      assigned_counters: '12',
      status: 'active'
    },
    {
      code: 'Sr-201',
      name: 'Cash Withdraw',
      assigned_counters: '10',
      status: 'inactive'
    },
    {
      code: 'Sr-202',
      name: 'Currency Exchange',
      assigned_counters: '3',
      status: 'archive'
    }
  ]

  const actions = [
    {
      label: 'Edit Service', action: 'navigate', link: '/admin/forms/update-service'
    },
    {
      label: 'Archive Service', action: 'dialog',
    },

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
        <CustomCard color='blue' heading='Total Services' icon={Cog} number='3'></CustomCard>
        <CustomCard color='green' heading='Active Services' icon={Activity} number='3'></CustomCard>
        <CustomCard color='red' heading='Inactive Services' icon={ShieldX} number='3'></CustomCard>
        <CustomCard color='grey' heading='Archived Services' icon={Archive} number='3'></CustomCard>
      </div>

      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />

        <Button variant='contained' color='info'>
          Add Service
        </Button>
      </div>

      <h1 className='my-10'>List of Services</h1>

      <div>
        <Table
          column_name={['#', 'Code', 'Name', 'Assigned Counters', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />
        {
          openDialog && dialogLabel === 'Archive Service' && (
            <ArchiveService open={openDialog} onClose={closeDialog} />
          )
        }
      </div>
    </div>
  )
}

export default Page
