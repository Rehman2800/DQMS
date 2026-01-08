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


export default function ArchiveEmployeeDialog({ open, onClose, id }) {

  const handleAction = async () => {
    console.log("employee Id", id)
    try {
      const res = await axiosAuth.delete(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/employee/${id}`)
      toast.success('Employee archived successfully')
      console.log("Response:",  res)
    } catch (error) {
      console.log(error)
      toast.error("Error Archiving Employee")
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Branch</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to archive employee?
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
