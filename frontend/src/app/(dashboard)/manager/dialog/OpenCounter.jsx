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

  const openCounter = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/update/status/${counter.id}`, { status: 'active' })
      if (res.data.status === true) {
        toast.success('Counter opened')
        onSuccess()
      }
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(error)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Close Counter</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to open counter no {counter?.number}?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await openCounter()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
