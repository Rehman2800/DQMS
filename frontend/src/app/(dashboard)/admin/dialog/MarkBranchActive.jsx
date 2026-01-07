'use client'

import React, { useState } from 'react'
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
import { useParams } from 'next/navigation'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";



export default function ArchiveBranchDialog({ open, onClose, id }) {

  const [changeStatus,setChangeStatus] = useState({status : 'active'});

  const handleAction = async () => {
    try {
      console.log('ID: ', id)
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/update/status/${id}`,changeStatus)
      console.log(res)
      toast.success(res.data.message)
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(error)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Branch</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to activate this branch?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={async () => {
              await handleAction()
              onClose()
            }}
          >
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
