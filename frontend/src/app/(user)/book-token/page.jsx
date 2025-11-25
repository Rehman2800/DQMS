'use client'

import * as React from 'react'
import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import { motion } from 'framer-motion'
import axios from 'axios'
import BookToken from '@/app/(user)/dialog/BookToken.jsx'
import { useRouter } from 'next/navigation'

// --------- NEW ORDER ---------
const steps = ['Select City', 'Select Service', 'Select Branch']

export default function ThreeStepStepper() {
  const navigate = useRouter()

  const [activeStep, setActiveStep] = useState(0)
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedBranch, setSelectedBranch] = useState('')
  const [selectedService, setSelectedService] = useState('')
  const [openDialog, setOpenDialog] = useState(false)

  const [rawCities, setRawCities] = useState([])
  const [cities, setCities] = useState([])
  const [branchesLeft, setLeftBranches] = useState([])
  const [servicesLeft, setLeftServices] = useState([])

  const [loadingCities, setLoadingCities] = useState(true)
  const [loadingServices, setLoadingServices] = useState(false)
  const [loadingBranches, setLoadingBranches] = useState(false)

  const handleNext = () => setActiveStep((current) => Math.min(current + 1, steps.length - 1))
  const handleBack = () => setActiveStep((current) => Math.max(current - 1, 0))
  const handleDialog = () => setOpenDialog(true)
  const closeDialog = () => setOpenDialog(false)

  // ---------------- Fetch Cities ----------------
  useEffect(() => {
    const getCities = async () => {
      try {
        setLoadingCities(true)
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/cities`)
        setRawCities(res.data.results)
      } catch (error) {
        console.error(error)
      } finally {
        setLoadingCities(false)
      }
    }
    getCities()
  }, [])

  // Clean city names
  useEffect(() => {
    const cleanedCities = rawCities.map((cityObj) => {
      let name = cityObj.city || ''
      while (/(District|Division|City|Tehsil)$/i.test(name)) {
        name = name.replace(/\b(District|Division|City|Tehsil)\b$/i, '').trim()
      }
      return { ...cityObj, city: name }
    })
    setCities(cleanedCities)
  }, [rawCities])

  // ---------------- Step 1 → Load services after city ----------------
  useEffect(() => {
    if (!selectedCity) {
      setLeftServices([])
      setSelectedService('')
      setLeftBranches([])
      setSelectedBranch('')
      return
    }

    const getServices = async () => {
      try {
        setLoadingServices(true)
        const res = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/getservices`)
        console.log('Services: ', res)
        setLeftServices(res.data.services || [])
      } catch (error) {
        console.error(error)
      } finally {
        setLoadingServices(false)
      }
    }

    getServices()
  }, [selectedCity])

  // ---------------- Step 2 → Load branches after service ----------------
  useEffect(() => {
    if (!selectedService) {
      setLeftBranches([])
      setSelectedBranch('')
      return
    }

    const getBranches = async () => {
      try {
        setLoadingBranches(true)
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/branches/by-service/${selectedService.id}`
        )
        setLeftBranches(res.data.branches || [])
      } catch (error) {
        console.error(error)
      } finally {
        setLoadingBranches(false)
      }
    }

    getBranches()
  }, [selectedService])

  // ---------------- Step Content ----------------
  const renderStepContent = (step) => {
    const setters = [setSelectedCity, setSelectedService, setSelectedBranch]

    // Loading states
    if (step === 0 && loadingCities)
      return loadingBox('Loading cities...')
    if (step === 1 && loadingServices)
      return loadingBox('Loading services...')
    if (step === 2 && loadingBranches)
      return loadingBox('Loading branches...')

    return (
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>
          {step === 0 ? 'City' : step === 1 ? 'Service' : 'Branch'}
        </InputLabel>

        <Select
          value={
            step === 0 ? selectedCity :
              step === 1 ? selectedService :
                selectedBranch
          }
          onChange={(e) => {
            setters[step](e.target.value)
            if (step < 2) handleNext()
          }}
        >
          {step === 0 &&
            cities.map((item) => (
              <MenuItem key={item.id} value={item.city}>
                {item.city}
              </MenuItem>
            ))}

          {step === 1 &&
            servicesLeft.map((service) => (
              <MenuItem key={service.id} value={service}>
                {service.name}
              </MenuItem>
            ))}

          {step === 2 &&
            branchesLeft.map((branch) => (
              <MenuItem key={branch.id} value={branch}>
                {branch.name}
              </MenuItem>
            ))}
        </Select>
      </FormControl>
    )
  }

  const loadingBox = (text) => (
    <Box className="flex flex-col items-center justify-center h-32">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce delay-75"></div>
        <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce delay-150"></div>
        <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce delay-300"></div>
      </div>
      <p className="mt-2 text-gray-500">{text}</p>
    </Box>
  )

  return (
    <Box className="flex justify-center items-center min-h-screen px-4 py-6 bg-gray-50">
      <Box className="w-full max-w-3xl p-6 rounded-2xl shadow-2xl bg-white">

        {/* Stepper */}
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => (
            <Step key={index}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        <Box className="mt-6">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {renderStepContent(activeStep)}
          </motion.div>
        </Box>

        {/* Navigation */}
        <Box className="flex justify-between items-center mt-6">

          {/* LEFT → Cancel */}
          <Button
            variant="outlined"
            color="primary"
            onClick={() => {
              navigate.push('/')
            }}
          >
            Cancel
          </Button>

          {/* RIGHT */}
          <Box className="flex gap-2">

            {/* Hide Back on Step 0 */}
            {activeStep > 0 && (
              <Button variant="outlined" onClick={handleBack}>
                Back
              </Button>
            )}

            {/* Next button */}
            {activeStep < 2 && (
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={
                  (activeStep === 0 && !selectedCity) ||
                  (activeStep === 1 && !selectedService)
                }
              >
                Next
              </Button>
            )}

            {/* Confirm on last step */}
            {activeStep === 2 && (
              <Button
                variant="contained"
                color="primary"
                onClick={handleDialog}
                disabled={!selectedBranch}
              >
                Confirm
              </Button>
            )}
          </Box>
        </Box>

        {activeStep === 2 && selectedBranch && (
          openDialog && <BookToken open={openDialog} onClose={closeDialog} />
        )}
      </Box>
    </Box>
  )
}
