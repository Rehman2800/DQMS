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
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";

export default function MarkServiceInactive({ open, onClose, serviceId }) {
  const user = JSON.parse(Cookies.get('user'));

  const [status,setStatus] = useState({status : 'active'});
  const markActive = async () => {
    try {
      console.log("Working")
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/change/service/status/${user?.employees?.branch_id}/${serviceId}`, status)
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
            Are you sure you want to activate cash withdraw service?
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
