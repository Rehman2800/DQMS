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
import axiosAuth from '@/lib/axios.js'
import { useRouter } from 'next/navigation'
import { useLoader } from '@/context/LoaderContext'


export default function AddServiceAgent({ open, onClose }) {

  const { setLoading } = useLoader();

  const [search, setSearch] = useState('')
  const [users, setUsers] = useState([])

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_USER_ENDPOINT}/search`, { params: { search } })
        setUsers(res.data.users)
      } catch (error) {
        console.error(error)
      }
    }
    getUsers()
  }, [search])

  const router = useRouter();

  const handleAddClick = (user) => {
    setLoading(true)
    router.push(`/admin/forms/add-employee/${user.id}`)
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Search and Add Employees</DialogTitle>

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
              variant="body2"
              color="text.secondary"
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
