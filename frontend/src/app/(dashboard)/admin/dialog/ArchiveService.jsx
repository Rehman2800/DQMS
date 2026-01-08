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
} from '@components/ui/alert-dialog.jsx'
import axios from 'axios'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";

export default function ArchiveBranchDialog({ open, onClose, id }) {
  const handleAction = async () => {
    try {
      const res = await axiosAuth.delete(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/service/${id}`);
      if (res.data.status === true) {
        console.log(res);
        toast.success(res.data.message);
      }

    } catch (error) {
      console.error(error);
    }
  }
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Service</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to archive this service? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await handleAction()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
