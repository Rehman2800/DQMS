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

import { AlertTriangle, XCircle, CheckCircle2 } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";

export default function CancelToken({ open, onClose, tokenId, onSuccess }) {

  const [token, setToken] = useState()
  const getToken = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/token/${tokenId}`)
      setToken(res.data.token)
      console.log("Token Response: ",res)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getToken()
  }, [])

  const handleCancelToken = async () => {
    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/token/${tokenId}`, { tokenStatus: 'cancelled' })
      if (res.data.status === true) {
        toast.success("Token cancelled")
        onSuccess();
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response.data.message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-sm rounded-2xl shadow-lg border border-gray-200 bg-white">
        <AlertDialogHeader className="flex flex-col items-center text-center space-y-3">
          <div className="bg-red-100 p-3 rounded-full">
            <AlertTriangle className="text-red-600" size={28} />
          </div>
          <AlertDialogTitle className="text-lg font-semibold text-gray-800">
            Cancel Token
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-500">
            Are you sure you want to cancel <span className="font-semibold text-gray-700">Token # {token?.number}</span>?
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Centered Buttons (wrapper div fixes shadcn alignment) */}
        <AlertDialogFooter>
          <div className="w-full flex justify-center gap-4">
            <AlertDialogCancel
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors"
            >
              <XCircle size={18} /> Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                handleCancelToken()
                onClose()
              }}
              className="flex items-center gap-2 bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
            >
              <CheckCircle2 size={18} /> Confirm
            </AlertDialogAction>
          </div>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
