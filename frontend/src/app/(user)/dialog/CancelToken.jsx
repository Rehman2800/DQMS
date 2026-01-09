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
import { XCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import axios from 'axios'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";

export default function CancelToken({ open, onClose, token, refresh }) {

  const cancelToken = async () => {
    try {
      const res = await axiosAuth().patch(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/update/status/${token.id}`, { tokenStatus: 'cancelled' })
      if (res.data.status === true) {
        toast.success('Token cancelled successfully')
        refresh(true)
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent
        className="
          bg-white p-0 rounded-2xl shadow-xl
          border border-gray-100 overflow-hidden
          w-[92%] sm:w-[420px]
        "
      >

        {/* Top Header Section */}
        <div className="relative bg-gradient-to-br from-red-500 via-red-600 to-red-700 p-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3"
          >
            <XCircle className="w-8 h-8 text-red-200" />
            <h2 className="text-xl font-bold tracking-wide">Cancel Token</h2>
          </motion.div>

          <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] bg-cover" />
        </div>

        {/* Main Content */}
        <div className="p-6">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Confirm Cancellation
            </AlertDialogTitle>

            <AlertDialogDescription className="text-gray-600 text-sm mt-2 leading-relaxed">
              You are about to cancel
              <span className="font-semibold text-red-600"> Token # {token?.number} </span>
              for the
              <span className="font-semibold text-red-600"> {token?.service?.name} </span>
              service.
              <br />
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="mt-6" />

          <AlertDialogFooter className="flex flex-col gap-3 sm:flex-row sm:justify-end">

            <AlertDialogCancel
              onClick={onClose}
              className="
                w-full sm:w-auto
                rounded-lg border border-gray-300
                text-gray-700 hover:bg-gray-100
                transition p-2
              "
            >
              Close
            </AlertDialogCancel>

            <Link href="/user/my-tokens" className="w-full sm:w-auto">
              <AlertDialogAction
                onClick={() => {
                  onClose()
                  cancelToken()
                }}
                className="
                  w-full sm:w-auto
                  rounded-lg bg-red-600 hover:bg-red-700
                  text-white transition p-2
                  flex items-center justify-center gap-2 shadow-md
                "
              >
                Confirm
                <ArrowRight className="w-4 h-4" />
              </AlertDialogAction>
            </Link>

          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
