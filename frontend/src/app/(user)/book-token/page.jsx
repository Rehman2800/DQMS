'use client'

import * as React from 'react'
import Box from '@mui/material/Box'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import { useEffect, useState } from 'react'
import BookToken from '@/app/(user)/dialog/BookToken.jsx'
import { motion } from 'framer-motion'
import axios from 'axios'
const steps = ['Select City', 'Select Branch', 'Select Service', 'Booking']



export default function HorizontalLinearStepper() {
  const [activeStep, setActiveStep] = useState(0)
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedBranch, setSelectedBranch] = useState('')
  const [selectedService, setSelectedService] = useState('')
  const [openDialog, setOpenDialog] = useState(false)

  const handleNext = () => setActiveStep((current) => current + 1)
  const handleBack = () => setActiveStep((current) => current - 1)
  const handleDialog = () => setOpenDialog(true)
  const closeDialog = () => setOpenDialog(false)

  const [rawCities, setRawCities] = useState([]);
  const getCities = async ()=>{
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/cities`);
      setRawCities(res.data.results);
      console.log(res);
    } catch(error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getCities()
  }, [])

  const [cities, setCities] = useState();
  useEffect(() => {
    const cleanedCities = rawCities.map((cityObj) => {
      let name = cityObj.city || '';

      // Remove 'the words like district, tehsil, division, city' at the end
      while (/(District|Division|City|Tehsil)$/i.test(name)) {
        name = name.replace(/\b(District|Division|City|Tehsil)\b$/i, '').trim();
      }

      return { ...cityObj, city: name };
    });

    setCities(cleanedCities);
  }, [rawCities]);

  useEffect(() => {
    console.log("Cities Name: ", cities);
  }, [cities])



  const renderStepContent = (step) => {

    if (step === 0 && (!cities || cities.length === 0)) {
      return (
        <Box className="flex flex-col items-center justify-center h-32">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-75"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-150"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-300"></div>
          </div>
          <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
            Loading cities...
          </Typography>
        </Box>
      )
    }

    const items = {
      0: [
        'Lahore',
        'Karachi',
        'Peshawar',
        'Islamabad'
      ],
      1: ['Main', 'City Center', 'Airport'],
      2: ['Consultation', 'Repair', 'Installation']
    }

    const setters = [
      setSelectedCity,
      setSelectedBranch,
      setSelectedService
    ]

    if (step < 3) {
      return (
        <FormControl fullWidth>
          <InputLabel>
            {step === 0 ? 'City' : step === 1 ? 'Branch' : 'Service'}
          </InputLabel>
          <Select
            value={
              step === 0
                ? selectedCity
                : step === 1
                  ? selectedBranch
                  : selectedService
            }
            onChange={(e) => {
              setters[step](e.target.value)
              handleNext()
            }}
            label={step === 0 ? 'City' : step === 1 ? 'Branch' : 'Service'}
          >
            {items[step].map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )
    }

    return (
      <Box textAlign="center">
        <Button
          variant="contained"
          size="large"
          color="primary"
          onClick={handleDialog}
          sx={{ mt: 2 }}
        >
          Book Token
        </Button>

        {openDialog && <BookToken open={openDialog} onClose={closeDialog} />}
      </Box>
    )
  }

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4
      }}
    >
      <Box
        sx={{
          width: { xs: '100%', sm: '90%', md: '70%', lg: '60%' },
          p: { xs: 3, sm: 4, md: 6 },
          borderRadius: 2,
          border: 1,
          borderColor: 'grey.300',
          boxShadow: 3,
          bgcolor: 'background.paper'
        }}
      >
        {/* Stepper */}
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Animated Step Content */}
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            mt: 5
          }}
        >
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{
              width: '100%',
              maxWidth: '450px' // field width centered & fixed
            }}
          >
            {renderStepContent(activeStep)}
          </motion.div>
        </Box>

        {/* Navigation */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mt: 4
          }}
        >
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>

          {activeStep < steps.length - 1 && (
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={
                (activeStep === 0 && !selectedCity) ||
                (activeStep === 1 && !selectedBranch) ||
                (activeStep === 2 && !selectedService)
              }
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  )
}
