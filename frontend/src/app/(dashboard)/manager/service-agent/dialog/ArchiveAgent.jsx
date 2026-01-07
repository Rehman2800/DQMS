'use client'

import React, { useEffect, useState } from 'react'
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

export default function ArchiveAgent({ open, onClose, agentId }) {

  const [employee, setEmployee] = useState()
  const getAgentData = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employee/${agentId}`)
      console.log(res)
      if (res.data.status === true) {
        setEmployee(res.data.employee.user)
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getAgentData()
  }, [])

  const handleArchiveAgent = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/archive/${agentId}`)
      if (res?.data?.status === true) {
        toast.success(res?.data?.message)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Agent</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to archive service agent {employee?.first_name + ' ' + employee?.last_name}?
          </AlertDialogDescription>

        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => {
            handleArchiveAgent()
            onClose()
          }}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
