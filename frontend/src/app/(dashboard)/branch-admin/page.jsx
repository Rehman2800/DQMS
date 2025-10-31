'use client'

import React from 'react'
import { Building2, MonitorDot, Layers, Users, Ticket } from 'lucide-react'
import { Button } from '@mui/material'

const AdminDashboard = () => {
    const stats = [
        { title: 'Total Branches', value: 12, icon: Building2, color: 'from-indigo-500 to-indigo-700' },
        { title: 'Total Counters', value: 48, icon: MonitorDot, color: 'from-blue-500 to-blue-700' },
        { title: 'Total Services', value: 24, icon: Layers, color: 'from-green-500 to-green-700' },
        { title: 'Total Users', value: 560, icon: Users, color: 'from-orange-500 to-orange-700' },
        { title: 'Active Tokens', value: 89, icon: Ticket, color: 'from-purple-500 to-purple-700' },
    ]

    return (
        <div className='p-8 min-h-screen bg-gray-50'>
            {/* Header */}
            <div className='mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between'>
                <div>
                    <h1 className='text-4xl font-bold text-gray-800 tracking-tight mb-2'>
                        DQMS Admin Dashboard
                    </h1>
                    <p className='text-gray-500 text-lg'>
                        Welcome back, Admin 👋 — here’s an overview of your system
                    </p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12'>
                {stats.map((item, index) => {
                    const Icon = item.icon
                    return (
                        <div
                            key={index}
                            className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between transform hover:scale-[1.02] transition-transform duration-300`}
                        >
                            <div className='flex items-center justify-between'>
                                <Icon size={36} className='opacity-90' />
                            </div>
                            <div className='mt-4'>
                                <p className='text-lg opacity-90'>{item.title}</p>
                                <h2 className='text-3xl font-bold'>{item.value}</h2>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Quick Actions */}
            <div className='bg-white rounded-2xl shadow-md p-6'>
                <h2 className='text-xl font-semibold text-gray-800 mb-4'>
                    Quick Actions
                </h2>
                <div className='flex flex-wrap gap-4'>
                    <Button variant='outlined' color='primary'>
                        Manage Branches
                    </Button>
                    <Button variant='outlined' color='success'>
                        View Counters
                    </Button>
                    <Button variant='outlined' color='secondary'>
                        Manage Services
                    </Button>
                    <Button variant='outlined' color='warning'>
                        View Users
                    </Button>
                    <Button variant='outlined' color='error'>
                        Token Reports
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
