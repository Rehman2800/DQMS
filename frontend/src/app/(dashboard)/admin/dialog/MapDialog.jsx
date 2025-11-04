'use client'

import React, { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, Button } from '@mui/material'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/app/(dashboard)/admin/dialog/MapView.jsx'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[400px] w-full text-gray-400">
      Loading map...
    </div>
  ),
})

export default function MapDialog({ open, onClose, onSelectLocation, defaultPosition }) {
  const [selectedPosition, setSelectedPosition] = useState(defaultPosition || [31.5204, 74.3587])

  const handleLocationSelect = (pos) => {
    setSelectedPosition(pos)
  }

  const handleDone = () => {
    if (onSelectLocation) onSelectLocation(selectedPosition)
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Select Branch Location</DialogTitle>
      <DialogContent>
        <MapView position={selectedPosition} onLocationSelect={handleLocationSelect} />

        <div className="mt-5 flex justify-center gap-3">
          <Button onClick={onClose} variant="outlined" color="primary">
            Cancel
          </Button>
          <Button onClick={handleDone} variant="contained" color="primary">
            Done
          </Button>
        </div>

        <p className="mt-4 text-sm text-gray-500 text-center">
          Selected: <b>{selectedPosition[0].toFixed(5)}</b>, <b>{selectedPosition[1].toFixed(5)}</b>
        </p>
      </DialogContent>
    </Dialog>
  )
}
