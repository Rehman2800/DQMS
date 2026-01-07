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
  const branchId = 1

  const [archivedBranches, setArchivedBranches] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchArchivedBranches = async () => {
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/archived/branches`)
      console.log(res)
      setArchivedBranches(res.data.branches)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch archived branches')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchArchivedBranches()
  }, [])

  const restoreBranch = async (branchId) => {
    const confirm = window.confirm('Are you sure you want to restore this branch?')
    if (!confirm) return

    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/restore/${branchId}`)
      if (res.data.status) {
        toast.success('Branch restored successfully')
        onSuccess && onSuccess()
        fetchArchivedBranches()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to restore branch')
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Archived Branches</DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box className="flex justify-center items-center p-4">
            <RefreshCw className="animate-spin" size={24} />
          </Box>
        ) : archivedBranches.length === 0 ? (
          <Box className="flex flex-col items-center p-4">
            <ShieldX size={40} className="text-gray-400 mb-2" />
            <Typography>No archived branches</Typography>
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="center">#</TableCell>
                <TableCell align="center">Code</TableCell>
                <TableCell align="left">Name</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {archivedBranches.map((branch, index) => (
                <TableRow key={branch.id}>
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">{branch.code}</TableCell>
                  <TableCell align="left">{branch.name}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => restoreBranch(branch.id)}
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
