// import Search from '@/app/my-components/Search'
'use client';

import CustomCard from '@/views/card-basic/CustomCard'
import Table from '@/views/dashboard/Table'
import { Cog } from 'lucide-react'
import { Activity } from 'lucide-react'
import { ShieldX } from 'lucide-react'

import React, { useState } from 'react'
import MarkInactive from '@/app/(dashboard)/branch-admin/dialog/MarkInactive';
import RemoveService from '@/app/(dashboard)/branch-admin/dialog/RemoveService';
import { Button } from '@mui/material';


function Page() {
  const data = [
    {
      service_code: 'Sr-100',
      service_name: 'Cash Deposit',
      avg_wait_time: '34',
      status: 'active'
    }
  ]

  const actions = [
    {
      label: 'Mark Inactive',
      action: 'dialog',
    },
    {
      label: 'Remove Service',
      action: 'dialog',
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
      <div className='flex justify-between'>
        <div>
          <h1 className='my-10'>Counter 1</h1>
          <h2>Assigned Agents: Ali, Asif</h2>
        </div>
        <div className='mt-10'>
          <Button variant='contained' color='error'>Close Booking</Button>
          <Button className='ml-3' variant='contained' color='warning'>Close Counter</Button>
        </div>
      </div>
      <div className='my-5 flex justify-between'>
        <CustomCard color='blue' heading='Total Services' icon={Cog} number='3'></CustomCard>
        <CustomCard color='green' heading='Active Services' icon={Activity} number='3'></CustomCard>
        <CustomCard color='red' heading='Inactive Services' icon={ShieldX} number='3'></CustomCard>
      </div>

      <div className='mt-12'>
        <Table
          column_name={['#', 'Service Code', 'Service Name', 'Avg wait time', 'Status', 'Actions']}
          table_data={data}
          actions={actions}
          handleDialog={handleDialog}
        />

        {
          openDialog && dialogLabel === 'Mark Inactive' && (
            <MarkInactive open={openDialog} onClose={closeDialog} />
          )
        }

        {
          openDialog && dialogLabel === 'Remove Service' && (
            <RemoveService open={openDialog} onClose={closeDialog} />
          )
        }

      </div>
    </div>
  )
}

export default Page
