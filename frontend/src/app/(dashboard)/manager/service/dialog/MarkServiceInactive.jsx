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
import { toast } from 'sonner'
import axios from 'axios'

export default function MarkServiceInactive({ open, onClose, serviceId }) {
  const user = JSON.parse(localStorage.getItem('user'));
  const branchId = user.employees.branch_id;
  
  const [status,setStatus] = useState({status : 'inactive'});
  const markInActive = async () => {
    try {
      console.log("Working")
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/change/service/status/${branchId}/${serviceId}`, status)
      console.log(res)
      if (res.data.status === true) {
        toast.success(res.data.message)
        console.log(res)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response.data.message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Make service inactive</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to deactivate cash withdraw service?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await markInActive()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
