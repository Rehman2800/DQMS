'use client'

import * as React from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import {Monitor, User2, Building2, MapPin, Layers, Activity} from 'lucide-react'
import CancelToken from '@/app/(user)/dialog/CancelToken.jsx'
import {useEffect, useState} from 'react'
import axios from 'axios'
import axiosAuth from "@/lib/axios.js";
import {useLoader} from "@/context/LoaderContext.js";

export default function TokenCard({token, refresh}) {
  const {setLoading} = useLoader();

  const [servingToken, setServingToken] = useState()
  const getServingToken = async () => {
    try {
      setLoading(true);
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/current/token/${token?.counter?.id}`)
      console.log(res)
      setServingToken(res.data.token)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const [queue, setQueue] = useState()
  const getQueue = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/queue/${token?.counter?.id}`)
      console.log("Queue Response:" ,res)
      setQueue(res.data.tokens.length)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getQueue()
    getServingToken()
  }, [])

  const [openDialog, setOpenDialog] = useState(false)
  const handleDialog = () => {
    setOpenDialog(true)
  }
  const closeDialog = () => {
    setOpenDialog(false)
  }

  return (
    <Card
      sx={{
        minWidth: 300,
        maxWidth: 360,
        minHeight: 320,
        borderRadius: 3,
        boxShadow: 4,
        background: 'linear-gradient(145deg, #f0f4ff, #ffffff)',
        p: 2
      }}
    >
      <CardContent>
        {/* Token & Wait Time */}
        <Box className="flex justify-between items-center mb-4">
          <Typography sx={{fontSize: 20, fontWeight: 'bold', color: '#1e3a8a'}}>
            Token # {token.number}
          </Typography>
          <Typography sx={{fontSize: 14, color: '#ef4444', fontWeight: 500}}>
            Est Wait Time: -
          </Typography>
        </Box>

        <Divider sx={{mb: 4}}/>

        {/* Info Section */}
        <Box className="space-y-3">
          <Box className="flex items-center gap-2">
            <Building2 size={20} className="text-indigo-500"/>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>Branch:</Typography>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>{token.branch.name}</Typography>
          </Box>
          <Box className="flex items-center gap-2">
            <Monitor size={20} className="text-indigo-500"/>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>Counter:</Typography>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>{token.counter.number}</Typography>
          </Box>

          <Box className="flex items-center gap-2">
            <MapPin size={20} className="text-indigo-500"/>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>Location: {token.counter.location}</Typography>
          </Box>

          <Box className="flex items-center gap-2">
            <Layers size={20} className="text-indigo-500"/>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>Service: {token.service.name}</Typography>
          </Box>

          <Box className="flex items-center gap-2">
            <Activity size={20} className="text-indigo-500"/>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>Now Serving: {servingToken?.number || '-'}</Typography>
          </Box>

          <Box className="flex items-center gap-2">
            <Activity size={20} className="text-indigo-500"/>
            <Typography sx={{fontWeight: 600, fontSize: 16}}>Clients in Queue: {queue ?? '-'}</Typography>
          </Box>
        </Box>
      </CardContent>

      {/* Action Button */}
      <CardActions sx={{mt: 2}}>
        <Button
          variant="contained"
          sx={{
            width: '100%',
            backgroundColor: '#6366f1',
            '&:hover': {backgroundColor: '#4f46e5'},
            color: '#fff',
            borderRadius: 2,
            px: 4,
            py: 2,
            fontWeight: 600
          }}
          onClick={handleDialog}
        >
          Cancel Token
        </Button>
      </CardActions>
      {
        openDialog && <CancelToken open={openDialog} onClose={closeDialog} token={token} refresh={refresh}/>
      }
    </Card>
  )
}
