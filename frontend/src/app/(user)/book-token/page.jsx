'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, X } from 'lucide-react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function TokenBookingUI() {
  const userId = 10;
  const navigate = useRouter()

  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [selectedBranch, setSelectedBranch] = useState(null)


  const next = () => setStep((prev) => prev + 1)
  const back = () => setStep((prev) => prev - 1)
  const cancel = () => console.log('Booking canceled')

  const [services, setServices] = useState([])
  const getServices = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/services/not-booked/${userId}`)
      console.log('Services: ', res.data.remaining_services)
      setServices(res.data.remaining_services)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getServices()
  }, [])


  const [cities, setCities] = useState([])
  const getCities = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/cities/${selectedService}`)
      console.log('Cities: ', res)
      setCities(res.data.cities)
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    getCities()
  }, [selectedService])


  const [branches, setBranches] = useState()
  const getBranches = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/branches/${selectedCity}`)
      console.log('Branches: ', res)
      setBranches(res.data.branches)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getBranches()
  }, [selectedCity])

  const [data, setData] = useState({})
  useEffect(() => {
    setData({
      service: selectedService,
      city: selectedCity,
      branch: selectedBranch
    })
  }, [selectedService, selectedCity, selectedBranch])


  return (
    <div className="w-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-purple-50 to-white min-h-screen">

      <Card className="w-full max-w-xl p-6 shadow-2xl rounded-2xl bg-white border border-purple-200 relative">
        <CardContent className="relative">

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-semibold mb-6 text-center text-purple-700"
          >
            {step === 1 && 'Select Service'}
            {step === 2 && 'Select City'}
            {step === 3 && 'Select Branch'}
          </motion.h2>

          {/* Steps */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-4 max-h-64 overflow-y-auto pr-1"
            >
              {services?.map((service) => (
                <button
                  key={service?.id}
                  onClick={() => {
                    setSelectedService(service?.id)
                    next()
                  }}
                  className={`p-4 text-xl border rounded-xl text-left shadow-sm hover:shadow-lg transition-all bg-white ${selectedService === service?.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200'
                  }`}
                >
                  {service?.name}
                </button>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-4 max-h-64 overflow-y-auto pr-1"
            >
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    setSelectedCity(city)
                    next()
                  }}
                  className={`p-4 text-lg border rounded-xl text-left shadow-sm hover:shadow-lg transition-all bg-white ${selectedCity === city
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200'
                  }`}
                >
                  {city}
                </button>
              ))}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-4 max-h-64 overflow-y-auto pr-1"
            >
              {branches.map((branch) => (
                <button
                  key={branch?.id}
                  onClick={() => setSelectedBranch(branch?.id)}
                  className={`p-4 border rounded-xl text-left shadow-sm hover:shadow-lg transition-all bg-white ${selectedBranch === branch?.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200'
                  }`}
                >
                  <div className="text-lg">{branch?.name}</div>
                  <div className="text-sm text-gray-500">
                    <div>Address: <span>{branch?.address}</span></div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {/* Bottom navigation (Cancel left, Back/Next/Confirm right) */}
          <div className="flex justify-between items-center mt-8">

            {/* Cancel button left */}
            <Button
              onClick={() => navigate.push('/')}
              className="flex items-center gap-2 rounded-xl bg-white hover:bg-purple-100
             text-purple-600 hover:text-purple-800 border border-purple-300 shadow-sm cursor-pointer
             transition-all duration-500 ease-in-out"
            >
              <span className="text-sm">Cancel</span>
            </Button>


            {/* Right buttons: Back + Next/Confirm */}
            <div className="flex gap-3">
              {step >= 2 && (
                <Button
                  variant="outline"
                  onClick={back}
                  className="rounded-xl border-purple-400 text-purple-600 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </Button>
              )}

              {step < 3 && (
                <Button
                  onClick={next}
                  disabled={
                    (step === 1 && !selectedService) ||
                    (step === 2 && !selectedCity)
                  }
                  className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-lg disabled:opacity-40 flex items-center gap-2"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </Button>
              )}

              {step === 3 && (
                <Button
                  disabled={!selectedBranch}
                  onClick={() => {
                    sessionStorage.setItem('bookingData', JSON.stringify(data));
                    navigate.push(`/available-tokens`);
                  }}

                  className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-lg disabled:opacity-40 flex items-center gap-2"
                >
                  Confirm <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>

          </div>

        </CardContent>
      </Card>
    </div>
  )
}
