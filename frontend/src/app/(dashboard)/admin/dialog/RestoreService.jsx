'use client'

import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography
} from '@mui/material'
import { toast } from 'sonner'
import axios from 'axios'
import { ShieldX, RefreshCw } from 'lucide-react'
import axiosAuth from "@/lib/axios.js";

export default function RestoreService({ open, onClose, onSuccess }) {

  const [archivedServices, setArchivedServices] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchArchivedServices = async () => {
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/archived/services`)
      console.log(res)
      setArchivedServices(res.data.services)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch archived service')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchArchivedServices()
  }, [])

  const restoreService = async (serviceId) => {
    const confirm = window.confirm('Are you sure you want to restore this service?')
    if (!confirm) return

    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/restore/${serviceId}`)
      if (res.data.status) {
        toast.success('Service restored successfully')
        onSuccess && onSuccess()
        fetchArchivedServices()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to restore service')
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Archived Managers</DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box className="flex justify-center items-center p-4">
            <RefreshCw className="animate-spin" size={24} />
          </Box>
        ) : archivedServices.length === 0 ? (
          <Box className="flex flex-col items-center p-4">
            <ShieldX size={40} className="text-gray-400 mb-2" />
            <Typography>No archived services</Typography>
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="center">#</TableCell>
                <TableCell align="center">code</TableCell>
                <TableCell align="left">name</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {archivedServices.map((service, index) => (
                <TableRow key={service.id}>
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">{service?.code}</TableCell>
                  <TableCell align="left">{service?.name}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => restoreService(service.id)}
                    >
                      Restore
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

        )}
      </DialogContent>

      <DialogActions>
        <Button className={'mt-3'} variant="outlined" onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
