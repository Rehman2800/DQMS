import React, { useState } from 'react'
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
import { TbSettingsPlus } from "react-icons/tb";

export default function AddServiceAgent({ open, onClose }) {
  const [search, setSearch] = useState('')

  const users = [
    { id: 1, name: 'Cash Deposit' },
    { id: 2, name: 'Cash Withdraw' },
    { id: 3, name: 'Currency Exchange' }
  ]

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleAddClick = user => {
    alert(`Confirm adding ${user.name}?`)
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth='sm'
    >
      <DialogTitle>Search and Add Service to Shadman Branch</DialogTitle>

      <DialogContent dividers>
        {/* === Search Bar === */}
        <Box sx={{ position: 'relative', mb: 2 }}>

          <TextField
            className=''
            fullWidth
            placeholder='Search service'
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{ pl: 4 }}
          />
        </Box>

        {/* === User List === */}
        <List sx={{ maxHeight: 300, overflowY: 'auto' }}>
          {filteredUsers.map(user => (
            <React.Fragment key={user.id}>
              <ListItem
                secondaryAction={
                  <IconButton
                    color='primary'
                    onClick={() => handleAddClick(user)}
                  >
                    <TbSettingsPlus />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={user.name}
                  secondary={user.email}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
          {filteredUsers.length === 0 && (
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
        <Button onClick={onClose} variant='outlined'>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
