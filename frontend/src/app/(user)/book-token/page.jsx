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
import { useState } from 'react'
import BookToken from '@/app/(user)/dialog/BookToken.jsx'

const steps = ['Select City', 'Select Branch', 'Select Service', 'Booking']

export default function HorizontalLinearStepper() {
  const [activeStep, setActiveStep] = useState(0)
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedBranch, setSelectedBranch] = useState('')
  const [selectedService, setSelectedService] = useState('')
  const [openDialog, setOpenDialog] = useState(false)

  const handleNext = () => setActiveStep((prev) => prev + 1)
  const handleBack = () => setActiveStep((prev) => prev - 1)
  const handleDialog = () => setOpenDialog(true)
  const closeDialog = () => setOpenDialog(false)

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <FormControl fullWidth>
            <InputLabel>City</InputLabel>
            <Select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              label="City"
            >
              <MenuItem value="Lahore">Lahore</MenuItem>
              <MenuItem value="Karachi">Karachi</MenuItem>
              <MenuItem value="Peshawar">Peshawar</MenuItem>
              <MenuItem value="Islamabad">Islamabad</MenuItem>
            </Select>
          </FormControl>
        )

      case 1:
        return (
          <FormControl fullWidth>
            <InputLabel>Branch</InputLabel>
            <Select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              label="Branch"
            >
              <MenuItem value="Main">Main</MenuItem>
              <MenuItem value="City Center">City Center</MenuItem>
              <MenuItem value="Airport">Airport</MenuItem>
            </Select>
          </FormControl>
        )

      case 2:
        return (
          <FormControl fullWidth>
            <InputLabel>Service</InputLabel>
            <Select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              label="Service"
            >
              <MenuItem value="Consultation">Consultation</MenuItem>
              <MenuItem value="Repair">Repair</MenuItem>
              <MenuItem value="Installation">Installation</MenuItem>
            </Select>
          </FormControl>
        )

      case 3:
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

      default:
        return <Typography>Something went wrong</Typography>
    }
  }

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 2, sm: 4, md: 6 },
        py: { xs: 4, sm: 6, md: 8 }
      }}
    >
      <Box
        sx={{
          width: { xs: '100%', sm: '90%', md: '60%', lg: '45%' },
          p: { xs: 3, sm: 4, md: 5 },
          borderRadius: 2,
          border: 1,
          borderColor: 'grey.300',
          boxShadow: 3,
          bgcolor: 'background.paper',
          transition: '0.3s ease'
        }}
      >
        {/* Stepper Header */}
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        <Box
          sx={{
            mt: { xs: 4, sm: 6 },
            mx: 'auto',
            width: { xs: '100%', sm: '80%' }
          }}
        >
          {renderStepContent(activeStep)}
        </Box>

        {/* Navigation Buttons */}
        {activeStep < steps.length && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              mt: { xs: 3, sm: 4 }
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
        )}
      </Box>
    </Box>
  )
}
