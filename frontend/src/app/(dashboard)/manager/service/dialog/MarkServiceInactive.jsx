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
  const [status,setStatus] = useState({status : 'inactive'});

  const markInActive = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/change/service/status/${user?.employees?.branch_id}/${serviceId}`, status)
      if (res.data.status === true) {
        toast.success(res.data.message)
      }
    } catch (error) {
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
