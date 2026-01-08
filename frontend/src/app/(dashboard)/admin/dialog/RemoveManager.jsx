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
import axiosAuth from "@/lib/axios.js";
import {toast} from "sonner";


export default function RemoveManagerDialog({ open, onClose, id }) {

  const handleAction = async () => {
    console.log("manager Id", id)
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/remove/branch/${id}`)
      toast.success('Branch removed successfully')
      console.log("Response:",  res)
    } catch (error) {
      console.log(error)
      toast.error("Error removing branch")
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Branch</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to remove employee branch?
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
