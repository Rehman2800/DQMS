'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField, MenuItem } from '@mui/material'
import { MonitorCheck, UserRound, Building2, Hash } from 'lucide-react'

const AssignCounterCard = () => {
    return (
        <div className='flex justify-center'>
            <Card className='w-[700px] rounded-2xl shadow-xl border border-gray-200'>
                {/* Header */}
                <div className='h-44 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 flex items-center justify-center gap-3 rounded-t-2xl shadow-md'>
                    <div className='p-4 bg-white rounded-xl shadow-inner'>
                        <MonitorCheck size={38} className='text-indigo-600' />
                    </div>
                    <h1 className='text-white text-3xl font-bold tracking-wide'>Change Counter</h1>
                </div>

                {/* Form */}
                <CardContent className='p-8'>
                    <form action='#'>
                        <div className='flex flex-col gap-6'>


                            {/* Branch Name */}
                            <div className='flex items-center gap-3'>
                                <div className='p-3 bg-purple-500 rounded-lg'>
                                    <Building2 size={22} color='white' />
                                </div>
                                <TextField
                                    fullWidth
                                    label='Branch Name'
                                    placeholder='e.g. Main Branch'
                                    variant='outlined'
                                    InputProps={{
                                        readOnly: true,
                                    }}
                                    value='Main Branch'
                                />
                            </div>
                            {/* Select Agent */}
                            <div className='flex items-center gap-3'>
                                <div className='p-3 bg-blue-500 rounded-lg'>
                                    <UserRound size={22} color='white' />
                                </div>
                                <TextField
                                    fullWidth
                                    label='Service Agent'
                                    variant='outlined'
                                    InputProps={{
                                        readOnly: true,
                                    }}
                                    value='Ali'
                                >
                                </TextField>
                            </div>

                            {/* Current Counter */}
                            <div className='flex items-center gap-3'>
                                <div className='p-3 bg-orange-500 rounded-lg'>
                                    <Hash size={22} color='white' />
                                </div>
                                <TextField
                                    fullWidth
                                    label='Current Counter'
                                    variant='outlined'
                                    InputProps={{
                                        readOnly: true,
                                    }}
                                    value='1'
                                >
                                </TextField>
                            </div>

                            {/* Select Counter */}
                            <div className='flex items-center gap-3'>
                                <div className='p-3 bg-green-500 rounded-lg'>
                                    <Hash size={22} color='white' />
                                </div>
                                <TextField
                                    select
                                    fullWidth
                                    label='Select Counter'
                                    defaultValue=''
                                    variant='outlined'
                                >
                                    <MenuItem value=''>-- Select Counter --</MenuItem>
                                    <MenuItem value='1'>Counter 1</MenuItem>
                                    <MenuItem value='2'>Counter 2</MenuItem>
                                    <MenuItem value='3'>Counter 3</MenuItem>
                                </TextField>
                            </div>



                            {/* Buttons */}
                            <div className='flex justify-center gap-4 mt-4'>
                                <Button
                                    variant='outlined'
                                    color='secondary'
                                    sx={{
                                        borderRadius: '12px',
                                        px: 4,
                                        py: 1,
                                        textTransform: 'none',
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant='contained'
                                    sx={{
                                        backgroundColor: '#4f46e5',
                                        '&:hover': { backgroundColor: '#4338ca' },
                                        borderRadius: '12px',
                                        px: 4,
                                        py: 1,
                                        textTransform: 'none',
                                    }}
                                >
                                    Assign
                                </Button>
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default AssignCounterCard
