'use client'

import React, {useEffect, useState} from 'react'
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
import {CheckCircle, Ticket, ArrowRight} from 'lucide-react'
import Link from 'next/link'
import {motion} from 'framer-motion'
import axios from 'axios'
import {toast} from 'sonner'
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";
import {useAuth} from "@/hooks/useAuth.js";
import {useLoader} from "@/context/LoaderContext.js";
import {useRouter} from "next/navigation";


export default function BookToken({open, onClose, counterId}) {

  const navigate = useRouter();
  const {setLoading} = useLoader();
  const user = useAuth();


  const [stored, setStored] = useState(null)

  useEffect(() => {
    const data = sessionStorage.getItem('bookingData')
    console.log("Data: ", data)
    if (data) {
      setStored(JSON.parse(data))
    }
  }, [])


  const bookToken = async () => {
    try {
      const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/token`, {
        branch_id: stored.branch,
        counter_id: counterId,
        service_id: stored.service,
        user_id: user?.id
      });

      if (res.data.status === true) {
        toast.success("Token booked successfully");
        setLoading(true);
        navigate.push('/user/my-tokens')
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Error booking token, please try again later')
      console.log(error)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent
        className="bg-white p-0 rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-[92%] sm:w-[420px]"
      >
        {/* Top Section */}
        <div className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-6 text-white">
          <motion.div
            initial={{opacity: 0, y: -10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4}}
            className="flex items-center gap-3"
          >
            <Ticket className="w-8 h-8 text-purple-200"/>
            <h2 className="text-xl font-bold tracking-wide">Book Your Token</h2>
          </motion.div>

          <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] bg-cover"/>
        </div>

        {/* Content Section */}
        <div className="p-6">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-purple-600"/>
              Confirm Booking
            </AlertDialogTitle>

            <AlertDialogDescription className="text-gray-600 text-sm mt-2 leading-relaxed">
              You are about to book token for the
              <span className="font-semibold text-purple-600"> Cash Withdrawal </span>
              service.
              <br/>
              Please confirm to continue.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="mt-6"/>

          <AlertDialogFooter className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <AlertDialogCancel
              onClick={onClose}
              className="w-full sm:w-auto rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition p-2"
            >
              Cancel
            </AlertDialogCancel>

            <div className="w-full sm:w-auto">
              <AlertDialogAction
                onClick={async () => {
                  onClose()
                  await bookToken()
                }}
                className="w-full sm:w-auto rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition p-2 flex items-center justify-center gap-2 shadow-md"
              >
                Confirm
                <ArrowRight className="w-4 h-4"/>
              </AlertDialogAction>
            </div>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
