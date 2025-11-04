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
} from '@/components/ui/alert-dialog'
import Link from 'next/link'

export default function CancelToken({ open, onClose }) {
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent
        className="
          w-[90%] sm:w-[400px] md:w-[480px]
          max-w-full rounded-xl
          p-4 sm:p-6 md:p-8
          bg-white shadow-lg
          transition-all duration-300
        "
      >
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg sm:text-xl font-semibold text-gray-800">
            Cancel Token
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
            Are you sure you want to cancel{' '}
            <span className="font-semibold text-indigo-600">Token #54</span> for the{' '}
            <span className="font-semibold text-indigo-600">Cash Withdrawal</span> service?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-6 flex flex-col sm:flex-row sm:justify-end sm:gap-3">
          {/* Cancel Button */}
          <AlertDialogCancel
            onClick={onClose}
            className="
              w-full sm:w-auto
              mb-2 sm:mb-0
              border border-gray-300 hover:bg-gray-100
              text-gray-700 transition-all
            "
          >
            Cancel
          </AlertDialogCancel>

          {/* Confirm Button */}
          <Link href="/my-tokens" className="w-full sm:w-auto">
            <AlertDialogAction
              onClick={() => {
                // Optional: add cancel logic here before closing
                onClose()
              }}
              className="
                w-full sm:w-auto
                bg-red-600 hover:bg-red-700
                text-white transition-all
              "
            >
              Confirm
            </AlertDialogAction>
          </Link>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
