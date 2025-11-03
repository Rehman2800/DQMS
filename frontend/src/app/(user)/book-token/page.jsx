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
  const [activeStep, setActiveStep] = React.useState(0)
  const [selectedCity, setSelectedCity] = React.useState('')
  const [selectedBranch, setSelectedBranch] = React.useState('')
  const [selectedService, setSelectedService] = React.useState('')

  const handleNext = () => setActiveStep((prev) => prev + 1)
  const handleBack = () => setActiveStep((prev) => prev - 1)

  const [openDialog, setOpenDialog] = useState('false');
  const handleDialog = ()=>{
    setOpenDialog(!openDialog);
  }
  const closeDialog = ()=>{
    setOpenDialog(false);
  }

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
            <Button variant="contained" size="large" color="primary" onClick={handleDialog}>
              Book Token
            </Button>
            {
              openDialog && <BookToken open={openDialog} setClose={closeDialog} />
            }
          </Box>
        )
      default:
        return <Typography>Something went wrong</Typography>
    }
  }

  return (
    <div className={'my-auto'}>
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', mt: 6 }}>
        <Box
          sx={{
            width: { xs: '90%', sm: '70%', md: '50%' },
            p: 4,
            borderRadius: 2,
            border: 1,
            borderColor: 'grey.300',
            boxShadow: 3,
            bgcolor: 'background.paper'
          }}
        >

          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <div className={'my-48 mx-20 px-20'}>
            <Box sx={{ mt: 4 }}>{renderStepContent(activeStep)}</Box>
          </div>

          {activeStep < steps.length && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button disabled={activeStep === 0} onClick={handleBack}>
                Back
              </Button>

              {/* Next button disabled until selection */}
              {activeStep < steps.length - 1 ?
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
                </Button> : null
              }
            </Box>
          )}
        </Box>
      </Box>
    </div>
  )
}
