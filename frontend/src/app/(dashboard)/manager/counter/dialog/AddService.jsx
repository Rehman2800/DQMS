import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material'
import { Search, UserPlus } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import { useParams } from 'next/navigation'
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";


export default function AddServiceAgent({ open, onClose, onSuccess }) {
  const params = useParams();
  const counterId = params.id;
  const [user, setUser] = useState(() => {
    const userCookie = Cookies.get('user')
    try {
      return userCookie ? JSON.parse(userCookie) : null
    } catch (e) {
      return null
    }
  })

// Now branchId will have data on the very first render
  const [branchId, setBranchId] = useState(user?.employees?.branch_id)


  const [search, setSearch] = useState('')
  const [services, setServices] = useState([])

  useEffect(() => {
    const getServices = async () => {
      try {
        const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/missing/services/${branchId}/${counterId}`, { params: { search } })
       console.log(res)
        setServices(res.data.services)
      } catch (error) {
        console.error(error)
      }
    }

    getServices()
  }, [search])

  // useEffect(() => {
  // }, [users, search])


  const handleAddClick = async (service) => {
    const decision = window.confirm(`Are you sure you want to add ${service?.name || ''} service`)
    console.log(decision)
    if (decision) {
      try {
        const res = await axiosAuth.patch(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/add/service/${counterId}/${service.id}`) //Later branch id will come in place of 1
        console.log(res)
        if (res.data.status === true) {
          toast.success(res.data.message)
          onSuccess()
        }

      } catch (error) {
        console.error(error)
      }
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Search and Add Managers</DialogTitle>

      <DialogContent dividers>
        {/* === Search Bar === */}
        <Box sx={{ position: 'relative', mb: 2 }}>

          <TextField
            className=""
            fullWidth
            placeholder="Search users by name or email"
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{ pl: 4 }}
          />
        </Box>

        {/* === User List === */}
        <List sx={{ maxHeight: 300, overflowY: 'auto' }}>
          {
            services
              ?
              services.map(service => (
                <React.Fragment key={service.id}>
                  <ListItem
                    secondaryAction={
                      <IconButton
                        color="primary"
                        onClick={() => handleAddClick(service)}
                      >
                        <UserPlus />
                      </IconButton>
                    }
                  >
                    <ListItemText
                      primary={service.name}
                      secondary={service.code}
                    />
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))
              :
              null
          }
          {services?.length === 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textAlign: 'center', mt: 2 }}
            >
              No services found.
            </Typography>
          )}
        </List>
      </DialogContent>

      <DialogActions>
        <div className={'mt-5'}>
          <Button onClick={onClose} variant="outlined">Close</Button>
        </div>
      </DialogActions>
    </Dialog>
  )
}
