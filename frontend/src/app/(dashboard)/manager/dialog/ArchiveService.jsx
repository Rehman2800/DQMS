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

export default function ArchiveCounter({ open, onClose, counterId, serviceId, onSuccess }) {

  const archiveService = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/archive/${counterId}/${serviceId}`)
      if (res.data.status === true) {
        toast.success(res.data.message)
        onSuccess()
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Service</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to archive service?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await archiveService()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
