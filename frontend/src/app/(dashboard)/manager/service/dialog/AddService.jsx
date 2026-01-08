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
import { TbSettingsPlus } from 'react-icons/tb'
import axios from 'axios'
import { toast } from 'sonner'
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";

export default function AddServiceAgent({ open, onClose, onSuccess}) {
  const [user,setUser] = useState()
  useEffect(()=>{
    const userCookie = Cookies.get('user');
    try {
      setUser(JSON.parse(userCookie))
    } catch (e) {
      setUser(null)
    }
  }, [])

  const [branchId, setBranchId] = useState()
  useEffect(() => {
    console.log("User Data: ", user)
    setBranchId(user?.employees?.branch_id)
  }, [user])

  const [services, setServices] = useState([])
  const getServices = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/branch/noservice/${branchId}`)
      setServices(res.data.addService)
      console.log(res.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getServices()
  }, [branchId])

  const [search, setSearch] = useState('')
  const [filteredServices, setFilter] = useState([])
  useEffect(() => {
    setFilter(services?.filter(service =>
      service?.name.toLowerCase().includes(search.toLowerCase())
    ))
  }, [search, services])


  const addService = async (serviceId, serviceName) => {
    const decision = window.confirm(`Are you sure you want to add ${serviceName} service in your branch`)
    if (decision) {
      try {

        const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/add/service/${branchId}/${serviceId}`)
        if (res.data.status === true) {
          toast.success('Service added successfully')
          onSuccess()
        }
      } catch (error) {
        toast.error(error.response.data.message)
      }
    }
  }

  // useEffect(() => {
  //   console.log(filteredServices);
  // }, [filteredServices]);


  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Search and Add Service to {} Branch</DialogTitle>

      <DialogContent dividers>
        {/* === Search Bar === */}
        <Box sx={{ position: 'relative', mb: 2 }}>

          <TextField
            className=""
            fullWidth
            placeholder="Search service"
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{ pl: 4 }}
          />
        </Box>

        {/* === User List === */}
        <List sx={{ maxHeight: 300, overflowY: 'auto' }}>
          {filteredServices?.map(service => (
            <React.Fragment key={service?.id}>
              <ListItem
                secondaryAction={
                  <IconButton
                    color="primary"
                    onClick={() => addService(service.id, service.name)}
                  >
                    <TbSettingsPlus />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={service?.name}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
          {filteredServices.length === 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textAlign: 'center', mt: 2 }}
            >
              No services to add.
            </Typography>
          )}
        </List>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="outlined" className={'mt-3'}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
