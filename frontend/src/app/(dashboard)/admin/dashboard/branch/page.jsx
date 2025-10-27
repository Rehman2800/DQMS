// import Search from '@/app/my-components/Search'
'use client'
import CardUser from '@/views/card-basic/CardUser'
import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Button } from '@mui/material'
import { Activity } from 'lucide-react'
import { Archive } from 'lucide-react'
import { ShieldX } from 'lucide-react'
import { Building2 } from 'lucide-react'
import React, { useState } from 'react'
import ArchiveBranch from '@/app/(dashboard)/admin/dialog/ArchiveBranch' // optional if using another dialog

function Page() {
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
      branch_code: 'B-200',
      name: 'Defence Branch',
      city: 'Lahore',
      branch_admin: 'Basharat',
      total_counter: 10,
      status: 'active'
    },
    {
      branch_code: 'B-200',
      name: 'Defence Branch',
      city: 'Karachi',
      branch_admin: 'Rehman',
      total_counter: 10,
      status: 'archive'
    },
    {
      branch_code: 'B-200',
      name: 'Shadman Branch',
      city: 'Lahore',
      branch_admin: 'Rehman',
      total_counter: 10,
      status: 'inactive'
    },
    {
      branch_code: 'B-200',
      name: 'Defence Branch',
      city: 'Lahore',
      branch_admin: 'Rehman',
      total_counter: 10,
      status: 'active'
    }
  ]

  const actions = [
    { label: 'Manage Branch', action: 'navigate', link: '/admin/forms/update-branch' },
    { label: 'Archive Branch', action: 'dialog' },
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
        <CustomCard color='blue' heading='Total Branches' icon={Building2} number='3'></CustomCard>
        <CustomCard color='green' heading='Active Branches' icon={Activity} number='3'></CustomCard>
        <CustomCard color='red' heading='Inactive Branches' icon={ShieldX} number='3'></CustomCard>
        <CustomCard color='grey' heading='Archived Branches' icon={Archive} number='3'></CustomCard>
      </div>

      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />

        <Button variant='contained' color='info'>
          Add Branch
        </Button>
      </div>

      <h1 className='my-10'>List of Branches</h1>

      <div>
        <Table
          column_name={['#', 'Branch Code', 'Name', 'City', 'Branch Admin', 'Total Counters', 'Status', 'Actions']}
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

export default Page
