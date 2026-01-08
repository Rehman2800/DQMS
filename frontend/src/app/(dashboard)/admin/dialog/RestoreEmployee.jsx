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

export default function RestoreEmployee({ open, onClose, onSuccess }) {
  const branchId = 1

  const [archivedEmployees, setArchivedEmployees] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchArchivedEmployees = async () => {
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/archived/employees`)
      console.log(res)
      setArchivedEmployees(res.data.managers)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch archived branches')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchArchivedEmployees()
  }, [])

  const restoreEmployee = async (employeeId) => {
    const confirm = window.confirm('Are you sure you want to restore this employee?')
    if (!confirm) return

    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/restore/${employeeId}`)
      if (res.data.status) {
        toast.success(res?.data?.message)
        onSuccess && onSuccess()
        fetchArchivedEmployees()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to restore manager')
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Archived Employees</DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box className="flex justify-center items-center p-4">
            <RefreshCw className="animate-spin" size={24} />
          </Box>
        ) : archivedEmployees.length === 0 ? (
          <Box className="flex flex-col items-center p-4">
            <ShieldX size={40} className="text-gray-400 mb-2" />
            <Typography>No archived employees</Typography>
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="center">#</TableCell>
                <TableCell align="center">Name</TableCell>
                <TableCell align="left">Email</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {archivedEmployees.map((employee, index) => (
                <TableRow key={employee.id}>
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">{`${employee.user.first_name} ${employee.user.last_name}`}</TableCell>
                  <TableCell align="left">{employee.user.email}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => restoreEmployee(employee.id)}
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
