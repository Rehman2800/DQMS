'use client';

import React, {useEffect} from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import axiosAuth from "@/lib/axios.js";
import {toast} from "sonner";

export default function ArchiveAgent({open, onClose, id, onSuccess}) {

  const removeCounter = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/remove/counter/${id}`)
      toast.success(res.data.message)
      onSuccess()
    } catch (e) {
      toast.error("Cannot remove agent from counter")
      console.log(e)
    }
  }


  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove Counter</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to remove agent from counter?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => {
            await removeCounter()
            onClose();
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
