'use client'

import React, { useState } from 'react'
import { Clock, User2, Building2, Layers, MonitorDot } from 'lucide-react'
import { Button, Card, CardContent, Divider, Typography } from '@mui/material'
import Link from 'next/link'

const WorkPanel = () => {
  const stats = [
    { title: 'Token Available', value: 12, icon: Building2, color: 'from-fuchsia-500 to-purple-600' },
    { title: 'Queue Length', value: 8, icon: MonitorDot, color: 'from-cyan-500 to-blue-600' },
    { title: 'Estimated Time', value: '1h 40min', icon: Layers, color: 'from-emerald-500 to-teal-600' }
  ]

  const customer = {
    name: 'Ali',
    service: 'Currency Exchange',
    avgTime: '5m',
    currentToken: 33,
    serviceTime: '2:40s'
  }

  return (
    <>
      {/* MAIN CARD */}
      <Card className="p-6 shadow-2xl rounded-2xl bg-gradient-to-br from-white via-indigo-50 to-indigo-100 border border-indigo-200">
        <CardContent>

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <Typography variant="h5" className="font-bold text-gray-800 tracking-tight">
              Current Token{' '}
              <span className="text-indigo-600 drop-shadow-md">#{customer.currentToken}</span>
            </Typography>

            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-5 h-5 text-indigo-600 drop-shadow-sm" />
              <span className="text-base font-medium">
                Service Time:{' '}
                <span className="text-indigo-700 font-semibold drop-shadow-sm">
                  {customer.serviceTime}
                </span>
              </span>
            </div>
          </div>

          {/* INFO CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">

            {/* Customer Name */}
            <div className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-white/90 to-indigo-100/60
                backdrop-blur-xl rounded-xl border border-indigo-200 shadow-xl hover:shadow-2xl hover:-translate-y-1
                transition-all duration-300">
              <div className="p-3 rounded-full bg-indigo-200/70 shadow-inner">
                <User2 className="w-8 h-8 text-indigo-700" />
              </div>
              <p className="text-xl font-semibold text-gray-800">{customer.name}</p>
              <p className="text-sm text-gray-600">Customer Name</p>
            </div>

            {/* Service Type */}
            <div className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-white/90 to-fuchsia-100/60
                backdrop-blur-xl rounded-xl border border-fuchsia-200 shadow-xl hover:shadow-2xl hover:-translate-y-1
                transition-all duration-300">
              <div className="p-3 rounded-full bg-fuchsia-200/70 shadow-inner">
                <Building2 className="w-8 h-8 text-fuchsia-700" />
              </div>
              <p className="text-xl font-semibold text-gray-800">{customer.service}</p>
              <p className="text-sm text-gray-600">Service Type</p>
            </div>

            {/* Avg Time */}
            <div className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-white/90 to-emerald-100/60
                backdrop-blur-xl rounded-xl border border-emerald-200 shadow-xl hover:shadow-2xl hover:-translate-y-1
                transition-all duration-300">
              <div className="p-3 rounded-full bg-emerald-200/70 shadow-inner">
                <Layers className="w-8 h-8 text-emerald-700" />
              </div>
              <p className="text-xl font-semibold text-gray-800">{customer.avgTime}</p>
              <p className="text-sm text-gray-600">Avg. Service Time</p>
            </div>

          </div>

          <Divider className="my-6" />

          {/* ACTION SECTION */}
          <Typography variant="subtitle1" className="font-semibold text-gray-700 mb-4">
            Actions
          </Typography>

          <div className="flex flex-wrap gap-3">
            <Button variant="contained" className="!capitalize !bg-indigo-600 hover:!bg-indigo-700 shadow-lg">
              Call Next
            </Button>
            <Button variant="contained" className="!capitalize !bg-green-600 hover:!bg-green-700 shadow-lg">
              Complete Service
            </Button>
            <Button variant="contained" className="!capitalize !bg-amber-500 hover:!bg-amber-600 shadow-lg">
              Put on Hold
            </Button>
            <Button variant="outlined" className="!capitalize !border-emerald-500 !text-emerald-700 hover:!bg-emerald-50">
              Customer Arrived
            </Button>

            <Link href="/service-agent/form/redirect">
              <Button variant="outlined" className="!capitalize !border-red-500 !text-red-600 hover:!bg-red-50">
                Redirect
              </Button>
            </Link>
          </div>

          <div className="font-bold text-red-600 mt-5 tracking-wide">
            Grace Time: 0:59s
          </div>
        </CardContent>
      </Card>

      {/* STATS */}
      <h1 className="mt-20 text-2xl font-semibold text-gray-800">Current Stats</h1>

      <div className="grid grid-flow-row sm:grid-flow-col auto-cols-fr gap-6 mt-10 mb-12">

        {stats.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-xl
                hover:shadow-2xl hover:scale-[1.03] transition-all duration-300`}
            >
              <Icon size={40} className="opacity-90 drop-shadow-lg" />
              <div className="mt-4">
                <p className="text-lg opacity-90">{item.title}</p>
                <h2 className="text-4xl font-bold drop-shadow-sm">{item.value}</h2>
              </div>
            </div>
          )
        })}

      </div>
    </>
  )
}

export default WorkPanel
