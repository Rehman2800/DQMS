'use client'

import React, {useEffect, useState} from 'react'
import {Card, CardContent} from '@components/ui/card.jsx'
import {Button} from '@components/ui/button.jsx'
import {motion} from 'framer-motion'
import {ArrowRight, ArrowLeft, X} from 'lucide-react'
import axios from 'axios'
import {useRouter} from 'next/navigation'
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";
import {useAuth} from "@/hooks/useAuth.js";
import {useLoader} from "@/context/LoaderContext.js";

export default function TokenBookingUI() {

  const {setLoading} = useLoader()
  const user = useAuth();
  const navigate = useRouter()

  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [selectedBranch, setSelectedBranch] = useState(null)

  // Loading states
  const [loadingServices, setLoadingServices] = useState(false)
  const [loadingCities, setLoadingCities] = useState(false)
  const [loadingBranches, setLoadingBranches] = useState(false)

  const next = () => setStep(prev => prev + 1)
  const back = () => setStep(prev => prev - 1)


  const userId = user?.id;
  const [services, setServices] = useState([])
  const getServices = async () => {
    if (!userId) {
      setLoadingServices(true)
      return
    }

    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/services/not-booked/${userId}`)
      setServices(res.data.remaining_services)
      console.log("Services: ",res.data.remaining_services)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingServices(false)
    }
  }

  useEffect(() => {
    getServices()
  }, [userId])


  const [cities, setCities] = useState([])
  const getCities = async () => {
    if (!selectedService) return
    setLoadingCities(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/cities/${selectedService}`)
      setCities(res.data.cities)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingCities(false)
    }
  }
  useEffect(() => {
    getCities()
  }, [selectedService])

  const [branches, setBranches] = useState([])
  const getBranches = async () => {
    if (!selectedCity) return
    setLoadingBranches(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/${selectedCity}`)
      setBranches(res.data.branches)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingBranches(false)
    }
  }
  useEffect(() => {
    getBranches()
  }, [selectedCity])

  const data = {
    service: selectedService,
    city: selectedCity,
    branch: selectedBranch,
  }

  const Spinner = () => (
    <div className="flex justify-center items-center p-10">
      <svg className="animate-spin h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none"
           viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
      </svg>
    </div>
  )

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-tr from-blue-100 via-white to-blue-50">
      <Card
        className="w-full max-w-xl p-8 rounded-3xl shadow-2xl border border-indigo-300 bg-white/90 backdrop-blur-sm">
        <CardContent className="relative">

          {/* Title */}
          <motion.h2
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4}}
            className="text-4xl font-extrabold text-center text-indigo-600 mb-8 tracking-wide"
          >
            {step === 1 && 'Select Service'}
            {step === 2 && 'Select City'}
            {step === 3 && 'Select Branch'}
          </motion.h2>

          {/* Steps */}
          {step === 1 && (
            loadingServices ? <Spinner/> :
              <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                className="grid grid-cols-1 gap-5 max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-indigo-100"
              >
                {services?.map(service => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setSelectedService(service.id)
                      next()
                    }}
                    className={`p-5 text-xl rounded-2xl border transition-all
                    shadow-sm hover:shadow-md duration-300 text-left font-semibold
                    ${selectedService === service.id
                      ? 'bg-indigo-100 border-indigo-500 text-indigo-700'
                      : 'bg-white border-gray-300 text-gray-800'
                    }`}
                  >
                    {service.name}
                  </button>
                ))}
              </motion.div>
          )}

          {step === 2 && (
            loadingCities ? <Spinner/> :
              <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                className="grid grid-cols-1 gap-5 max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-indigo-100"
              >
                {cities.map(city => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city)
                      next()
                    }}
                    className={`p-5 text-lg rounded-2xl border transition-all
                    shadow-sm hover:shadow-md duration-300 text-left font-semibold
                    ${selectedCity === city
                      ? 'bg-indigo-100 border-indigo-500 text-indigo-700'
                      : 'bg-white border-gray-300 text-gray-800'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </motion.div>
          )}

          {step === 3 && (
            loadingBranches ? <Spinner/> :
              <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                className="grid grid-cols-1 gap-5 max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-indigo-100"
              >
                {branches.map(branch => (
                  <button
                    key={branch.id}
                    onClick={() => setSelectedBranch(branch.id)}
                    className={`p-5 rounded-2xl border transition-all
                    shadow-sm hover:shadow-md duration-300 text-left
                    ${selectedBranch === branch.id
                      ? 'bg-indigo-100 border-indigo-500 text-indigo-700'
                      : 'bg-white border-gray-300 text-gray-800'
                    }`}
                  >
                    <div className="text-lg font-semibold">{branch.name}</div>
                    <div className="text-sm text-gray-500 mt-1">Address: {branch.address}</div>
                  </button>
                ))}
              </motion.div>
          )}

          {/* Bottom navigation */}
          <div className="flex justify-between items-center mt-10">

            {/* Cancel */}
            <Button
              onClick={() => navigate.push('/')}
              className="flex items-center gap-2 rounded-xl bg-white hover:bg-indigo-100
               text-indigo-700 hover:text-indigo-900 border border-indigo-400 shadow-md transition-all duration-300"
            >
              <X className="w-5 h-5"/> <span className="text-sm font-semibold">Cancel</span>
            </Button>

            {/* Back + Next/Confirm */}
            <div className="flex gap-4">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={back}
                  className="rounded-xl border-indigo-400 text-indigo-700 flex items-center gap-2 font-semibold"
                >
                  <ArrowLeft className="w-5 h-5"/> Back
                </Button>
              )}

              {step < 3 && (
                <Button
                  onClick={next}
                  disabled={
                    (step === 1 && !selectedService) ||
                    (step === 2 && !selectedCity)
                  }
                  className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg disabled:opacity-50 flex items-center gap-2 font-semibold"
                >
                  Next <ArrowRight className="w-5 h-5"/>
                </Button>
              )}

              {step === 3 && (
                <Button
                  disabled={!selectedBranch}
                  onClick={() => {
                    sessionStorage.setItem('bookingData', JSON.stringify(data))
                    setLoading(true)
                    navigate.push(`/user/available-tokens`)
                  }}
                  className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg disabled:opacity-50 flex items-center gap-2 font-semibold"
                >
                  Confirm <ArrowRight className="w-5 h-5"/>
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
