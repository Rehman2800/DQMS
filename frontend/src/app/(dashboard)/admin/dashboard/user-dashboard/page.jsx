'use client'

import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import { MapPin } from 'lucide-react'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'
import { ShieldX } from 'lucide-react'
import React, { useState } from 'react'
import MakeBranchAdmin from '@/app/(dashboard)/admin/dialog/MakeBranchAdmin.jsx'
import MakeServiceAgent from '@/app/(dashboard)/admin/dialog/MakeServiceAgent.jsx'

function Page() {
  const data = [
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      role: 'user',
      assigned_branch: '',
      status: 'active'
    },
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      role: 'Branch Admin',
      assigned_branch: 'Defence Branch',
      status: 'banned'
    },
    {
      name: 'Rehman',
      email: 'rehman@example.com',
      city: 'Lahore',
      role: 'Service Agent',
      assigned_branch: 'Shadman Baranch',
      status: 'archive'
    }
  ]

  const actions = [
    {
      label: 'Make Branch Admin', action: 'dialog',
    },
    {
      label: 'Make Service Agent', action: 'dialog',
    },
    {
      label: 'View Profile', action: 'navigate', link: ''
    }
  ]

  const [openDialog, setOpenDialog] = useState(false);
  const [dialogLabel, setDialogLabel] = useState('');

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
        <CustomCard color='blue' heading='Total Users' icon={Cog} number='3'></CustomCard>
        <CustomCard color='blue' heading='Active Users' icon={Activity} number='3'></CustomCard>
        <CustomCard color='blue' heading='Banned Users' icon={ShieldX} number='3'></CustomCard>
        <CustomCard color='green' heading='Cities' icon={MapPin} number='3'></CustomCard>
      </div>

      <div className='mt-10 flex justify-between items-center w-full my-5'>
        <input
          type='text'
          placeholder='Search...'
          className='h-10 w-90 max-w-sm rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200'
        />
      </div>

      <h1 className='my-10'>List of Users</h1>

      <div>
        <Table
          column_name={['#', 'Name', 'Email', 'City', 'Role', 'Assigned Branch', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />
        {
          openDialog && dialogLabel === 'Make Branch Admin' && (
            <MakeBranchAdmin open={openDialog} onClose={closeDialog} />
          )
        }

        {
          openDialog && dialogLabel === 'Make Service Agent' && (
            <MakeServiceAgent open={openDialog} onClose={closeDialog} />
          )
        }
      </div>
    </div>
  )
}

export default Page
