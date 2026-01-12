'use client'

import Card from '@/app/(user)/Component/AvailableTokenCard.jsx'
import { useEffect, useState } from 'react'
import axios from 'axios'
import axiosAuth from "@/lib/axios.js";
import {useLoader} from "@/context/LoaderContext.js";

export default function BasicCard() {
  const {setLoading} = useLoader();
  const [stored, setStored] = useState(null)
  const [counters, setCounters] = useState([])

  // Load booking data from sessionStorage
  useEffect(() => {
    const data = sessionStorage.getItem('bookingData')
    if (data) {
      setStored(JSON.parse(data))
    }
  }, [])


  const getCounters = async () => {
    if (!stored) return

    try {
      setLoading(true);
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/available/counters/${stored.branch}/${stored.service}`)
      setCounters(res.data.counters || [])
    } catch (error) {
      console.error(error)
      setCounters([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCounters()
  }, [stored])

  return (
    <div className="container mx-auto mt-10 px-4 sm:px-6 md:px-10 lg:px-20">

      {counters.length > 0 ? (
        <>
          <h1 className="my-5 text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
            Counters Available ({counters.length})
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {counters.map((counter) => (
              <Card key={counter?.id} counter={counter} />
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center mt-20 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-24 w-24 text-gray-300 mb-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 17v-4h6v4m2 0a2 2 0 01-2 2H9a2 2 0 01-2-2m10-10V5a2 2 0 00-2-2H9a2 2 0 00-2 2v2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2"
            />
          </svg>
          <p className="text-gray-500 text-lg">No counters are available at the moment.</p>
          <p className="text-gray-400 text-sm">Please check back later or choose another branch.</p>
        </div>
      )}
    </div>
  )
}
