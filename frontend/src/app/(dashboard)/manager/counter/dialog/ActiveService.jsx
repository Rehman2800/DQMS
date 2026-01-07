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
import axiosAuth from "@/lib/axios.js";

export default function ActiveService({ open, onClose, serviceId, counter, onSuccess }) {

  const [status,setStatus] = useState({status : 'active'});
  const markActive = async () => {
    try {

      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/change/service/status/${counter.id}/${serviceId}`, status)
      console.log(res)
      if (res.data.status === true) {
        toast.success(res.data.message)
        onSuccess()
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
          <AlertDialogTitle>Make Service Active</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to activate this service?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await markActive()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
