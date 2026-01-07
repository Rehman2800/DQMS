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

  const [archivedAgents, setArchivedAgents] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchArchivedAgents = async () => {
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/archived/agents/${branchId}`)
      console.log(res)
      setArchivedAgents(res.data.agents)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch archived services')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchArchivedAgents()
  }, [])

  const restoreAgent = async (agentId) => {
    const confirm = window.confirm('Are you sure you want to restore this agent?')
    if (!confirm) return

    try {
      const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/restore/${agentId}`)
      if (res.data.status) {
        toast.success('Service restored successfully')
        onSuccess && onSuccess()
        fetchArchivedAgents()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to restore service')
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Archived Services</DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box className="flex justify-center items-center p-4">
            <RefreshCw className="animate-spin" size={24} />
          </Box>
        ) : archivedAgents?.length === 0 ? (
          <Box className="flex flex-col items-center p-4">
            <ShieldX size={40} className="text-gray-400 mb-2" />
            <Typography>No archived agents</Typography>
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="center">#</TableCell>
                <TableCell align="center">Name</TableCell>
                <TableCell align="left">Email</TableCell>
                <TableCell align="left">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {archivedAgents?.map((agent, index) => (
                <TableRow key={agent.id}>
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">{`${agent.user.first_name} ${agent.user.last_name}`}</TableCell>
                  <TableCell align="left">{agent.user.email}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => restoreAgent(agent.id)}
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
