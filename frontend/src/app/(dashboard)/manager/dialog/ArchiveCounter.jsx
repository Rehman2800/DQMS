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

export default function ArchiveCounter({ open, onClose, counter, onSuccess }) {

  const archiveCounter = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/archive/${counter?.id}`)
      if (res.data.status === true) {
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Counter</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to archive counter no {counter?.number}?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await archiveCounter()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
