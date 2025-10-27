'use client';

import React from 'react'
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

import { AlertTriangle, XCircle, CheckCircle2 } from 'lucide-react'

export default function CancelToken({ open, onClose }) {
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
                        Are you sure you want to cancel <span className="font-semibold text-gray-700">Token #52</span>?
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
                                // Add your cancel logic here
                                onClose();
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
