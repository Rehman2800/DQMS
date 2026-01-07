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
import axiosAuth from "@/lib/axios.js";


export default function AddServiceAgent({ open, onClose, onSuccess }) {
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState([])

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_USER_ENDPOINT}/search`, { params: { search } })
        setUsers(res.data.users)
      } catch (error) {
        console.error(error)
      }
    }

    getUsers();
  }, [search])

  // useEffect(() => {
  // }, [users, search])


  const handleAddClick = async (user) => {
    const decision = window.confirm(`Are you sure you want to make ${user.first_name} service agent?`)
    console.log(decision)
    if (decision) {
      try {
        const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/create/agent/${user.id}/1`) //Later branch id will come in place of 1
        if (res.data.status === true) {
          toast.success(res.data.message)
          onSuccess()
        } else {
          toast.error(res.data.message)
        }

        console.log(res)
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
            users
              ?
              users.map(user => (
                <React.Fragment key={user.id}>
                  <ListItem
                    secondaryAction={
                      <IconButton
                        color="primary"
                        onClick={() => handleAddClick(user)}
                      >
                        <UserPlus />
                      </IconButton>
                    }
                  >
                    <ListItemText
                      primary={`${user.first_name} ${user.last_name}`}
                      secondary={user.email}
                    />
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))
              :
              null
          }
          {users?.length === 0 && (
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ textAlign: 'center', mt: 2 }}
            >
              No users found.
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
