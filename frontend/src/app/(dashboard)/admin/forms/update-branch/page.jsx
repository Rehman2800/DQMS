'use client'

import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, Checkbox, FormControlLabel } from '@mui/material'
import { Building2, MapPin, Settings, User, Mail, Phone } from 'lucide-react'
import MapDialog from '@/app/(dashboard)/admin/dialog/MapDialog.jsx'

export default function CardUser() {
  const [allTimeActive, setAllTimeActive] = useState(false)
  const [branchPosition, setBranchPosition] = useState([31.5204, 74.3587])
  const [openDialog, setOpenDialog] = useState(false)

  const handleAllTimeActive = () => setAllTimeActive(!allTimeActive)
  const handleOpenDialog = () => setOpenDialog(!openDialog)

  return (
    <div className="flex justify-center mt-10">
      <Card className="w-[950px] shadow-2xl rounded-2xl border border-purple-200">
        {/* === Header Section === */}
        <div className="h-48 bg-gradient-to-r from-purple-700 via-purple-600 to-purple-400 flex items-center justify-center px-8 rounded-t-2xl shadow-lg">
          <span className="p-3 mr-3 bg-white rounded-xl shadow-md">
            <Building2 size={35} className="text-purple-700" />
          </span>
          <h1 className="text-white text-3xl font-semibold tracking-wide">Edit Branch</h1>
        </div>

        {/* === Form Section === */}
        <CardContent className="relative p-8 bg-gradient-to-br from-purple-50 to-white">
          <form>
            {/* Branch Info */}
            <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
              {[
                { icon: <Settings size={28} color="white" />, label: 'Branch Code', value: 'BR-300' },
                { icon: <User size={28} color="white" />, label: 'Branch Admin', value: 'Ali' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="w-full h-25 p-5 bg-gradient-to-r from-purple-100 to-purple-50 rounded-lg flex items-center border border-purple-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="p-4 bg-purple-600 rounded-xl flex justify-center items-center shadow-md">
                    {item.icon}
                  </div>
                  <div className="flex flex-col ml-3">
                    <span className="text-purple-800 font-medium">{item.label}</span>
                    <span className="text-2xl font-bold text-purple-700">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Email */}
            <div className="w-full h-25 p-5 bg-gradient-to-r from-purple-100 to-purple-50 rounded-lg flex items-center border border-purple-200 hover:shadow-md transition-all duration-300 mb-5">
              <div className="p-4 bg-purple-600 rounded-xl flex justify-center items-center shadow-md">
                <Mail size={28} color="white" />
              </div>
              <div className="flex flex-col ml-3">
                <span className="text-purple-800 font-medium">Email</span>
                <span className="text-2xl font-bold text-purple-700">branch-300@example.com</span>
              </div>
            </div>

            {/* Phone + Active */}
            <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
              <div className="flex-1">
                <TextField
                  fullWidth
                  type="text"
                  label="Phone Number"
                  placeholder="e.g. +92 300 1234567"
                  InputProps={{
                    startAdornment: (
                      <Phone size={18} className="mr-2 text-purple-600" />
                    )
                  }}
                />
              </div>
              <div className="flex-1 flex items-center justify-start md:justify-center bg-purple-50 rounded-lg px-3 border border-purple-200">
                <FormControlLabel
                  control={
                    <Checkbox
                      onClick={handleAllTimeActive}
                      sx={{
                        color: '#9333ea',
                        '&.Mui-checked': { color: '#9333ea' }
                      }}
                    />
                  }
                  label="All Time Active"
                />
              </div>
            </div>

            {/* Opening & Closing Time */}
            {!allTimeActive && (
              <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
                <TextField
                  fullWidth
                  type="time"
                  label="Opening Time"
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  fullWidth
                  type="time"
                  label="Closing Time"
                  InputLabelProps={{ shrink: true }}
                />
              </div>
            )}

            {/* Address */}
            <div className="flex flex-col mb-5">
              <TextField
                fullWidth
                multiline
                minRows={2}
                label="Address"
                placeholder="Enter full branch address..."
                variant="outlined"
              />
            </div>

            {/* Map */}
            <div className="mb-5">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2 text-purple-700">
                <MapPin size={22} /> Branch Location
              </h2>
              <Button
                variant="contained"
                onClick={handleOpenDialog}
                startIcon={<MapPin size={20} />}
                sx={{
                  background: 'linear-gradient(135deg, #7e22ce 0%, #a855f7 100%)',
                  color: '#fff',
                  fontWeight: 600,
                  textTransform: 'none',
                  borderRadius: '12px',
                  px: 3,
                  py: 1.4,
                  boxShadow: '0 4px 14px rgba(168, 85, 247, 0.4)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #9333ea 0%, #c084fc 100%)',
                    boxShadow: '0 6px 20px rgba(168, 85, 247, 0.5)',
                    transform: 'translateY(-2px)'
                  },
                  '&:active': { transform: 'translateY(0)' }
                }}
              >
                Select Location
              </Button>

              {openDialog && (
                <MapDialog
                  open={openDialog}
                  onClose={() => setOpenDialog(false)}
                  defaultPosition={branchPosition}
                  onSelectLocation={(pos) => {
                    setBranchPosition(pos)
                    console.log('Selected Location:', pos)
                  }}
                />
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-6">
              <Button
                variant="outlined"
                color="secondary"
                sx={{
                  textTransform: 'none',
                  borderRadius: '10px',
                  px: 4,
                  py: 1.2,
                  borderColor: '#9333ea',
                  color: '#9333ea',
                  '&:hover': {
                    background: 'rgba(147, 51, 234, 0.08)',
                    borderColor: '#7e22ce'
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                sx={{
                  background: 'linear-gradient(to right, #9333ea, #7e22ce)',
                  textTransform: 'none',
                  borderRadius: '10px',
                  px: 4,
                  py: 1.2,
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(147, 51, 234, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(to right, #a855f7, #9333ea)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Save Branch
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
