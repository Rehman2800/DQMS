'use client'

import React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog'
import axiosAuth from '@/lib/axios.js'
import { toast } from 'sonner'

export default function CloseCounter({ open, onClose, counter, onSuccess }) {

  const closeCounter = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/update/status/${counter.id}`, { status: 'inactive' })
      if (res.data.status === true) {
        toast.success('Counter closed')
        onSuccess();
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Close Counter</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to close counter no {counter?.number}?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await closeCounter()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
