'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function EditCounterDialog({ open, onOpenChange, row }) {
  const [name, setName] = useState(row?.name || '')

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[500px]'>
        <DialogHeader>
          <DialogTitle>Edit Counter</DialogTitle>
        </DialogHeader>

        <input
          type='text'
          value={name}
          onChange={e => setName(e.target.value)}
          className='w-full border rounded-md p-2 mt-3'
          placeholder='Enter counter name'
        />

        <DialogFooter className='mt-4'>
          <Button variant='outline' onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              console.log('Updated:', name)
              onOpenChange(false)
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
