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

export default function ArchiveBranchDialog({ open, onClose, id }) {
  const handleAction = async () => {
    try {
      console.log('ID: ', id)
      const res = await axios.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/archive/${id}`)
      console.log('ID: ', id)
      console.log(res)
    } catch (error) {
      console.error(error.message)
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
