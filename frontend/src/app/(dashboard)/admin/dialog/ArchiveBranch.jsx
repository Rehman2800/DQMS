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

      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/archive/${id}`)
      if (res.data.status === true) {
        toast.success('Branch archived successfully')
      }
      console.log(res)
    } catch (error) {
      console.error(error.message)
      toast.error(error.response.data.message)
    }


  }
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Branch</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to archive this branch?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() =>{
            onClose()
            handleAction()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
