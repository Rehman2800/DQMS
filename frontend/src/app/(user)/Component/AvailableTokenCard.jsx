'use client'

import * as React from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import { Ticket, Activity, Clock, Building2 } from 'lucide-react'
import BookToken from '@/app/(user)/dialog/BookToken.jsx'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import axios from 'axios'
import axiosAuth from "@/lib/axios.js";

export default function ModernTokenCard(counter) {

  const token = {
    number: 50,
    estWait: '1h 40min',
    location: 'Main Hall',
    nowServing: 'Token 35'
  }

  const [currentToken, setCurrentToken] = useState()
  const getCurrentToken = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/current/token/${counter?.counter?.id}`)
      console.log("Current Token: ",res)
      setCurrentToken(res?.data?.token || null)
    } catch (error) {
      console.error(error)
    }
  }


  const [queue, setQueue] = useState()
  const getQueue = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/queue/${counter?.counter?.id}`)
      console.log(res)
      setQueue(res.data.tokens.length)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getCurrentToken()
    getQueue()
  }, [])


  const [openDialog, setOpenDialog] = useState(false)
  const handleDialog = () => setOpenDialog(true)
  const closeDialog = () => setOpenDialog(false)

  return (
    <Card
      sx={{
        minWidth: 320,
        maxWidth: 380,
        borderRadius: 4,
        padding: 3,
        backdropFilter: 'blur(12px)',
        background: 'rgba(255, 255, 255, 0.75)',
        boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 18px 40px rgba(0,0,0,0.12)'
        }
      }}
    >
      <CardContent>

        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box display="flex" alignItems="center" gap={1}>
            <Building2 size={22} className="text-indigo-600" />
            <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#3730a3' }}>
              Counter {counter?.counter?.number}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Info list */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>

          {/* Now Serving */}
          <Box display="flex" gap={2} alignItems="center">
            <Activity size={22} className="text-indigo-600" />
            <Box>
              <Typography sx={{ fontSize: 14, color: '#64748b' }}>
                Now Serving
              </Typography>
              <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>
                {currentToken?.number || '-'}
              </Typography>
            </Box>
          </Box>

          {/* Available Token */}
          <Box display="flex" gap={2} alignItems="center">
            <Ticket size={22} className="text-indigo-600" />
            <Box>
              <Typography sx={{ fontSize: 14, color: '#64748b' }}>
                Remaining In Queue
              </Typography>
              <Typography sx={{ fontSize: 20, fontWeight: 700, color: '#0f172a' }}>
                {queue ?? '-'}
              </Typography>
            </Box>
          </Box>

          {/* Estimated Time */}
          <Box display="flex" gap={2} alignItems="center">
            <Clock size={22} className="text-indigo-600" />
            <Box>
              <Typography sx={{ fontSize: 14, color: '#64748b' }}>
                Estimated Wait Time
              </Typography>
              <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>
                {token.estWait}
              </Typography>
            </Box>
          </Box>

        </Box>
      </CardContent>

      {/* CTA Button */}
      <CardActions sx={{ mt: 2 }}>
        <Button
          fullWidth
          onClick={async ()=>{
            handleDialog()
          }}
          sx={{
            background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
            fontWeight: 600,
            color: '#fff',
            borderRadius: 1,
            py: 2,
            '&:hover': {
              background: 'linear-gradient(to right, #4f46e5, #7c3aed)'
            }
          }}
        >
          Book Token
        </Button>
      </CardActions>

      {openDialog && <BookToken open={openDialog} onClose={closeDialog} counterId={counter.counter.id} />}
    </Card>
  )
}
