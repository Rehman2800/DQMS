'use client'

import React, { useState } from 'react'
import { Clock, User2, Building2, Layers, MonitorDot, Users, Ticket } from 'lucide-react'
import { Button, Card, CardContent, Divider, Typography } from '@mui/material'
import Link from 'next/link'

const WorkPanel = () => {

  const stats = [
    { title: 'Token Available', value: 12, icon: Building2, color: 'from-indigo-500 to-indigo-700' },
    { title: 'Queue Length', value: 8, icon: MonitorDot, color: 'from-blue-500 to-blue-700' },
    { title: 'Estimated Tme', value: '1h 40min', icon: Layers, color: 'from-green-500 to-green-700' }
  ]

  const customer = {
    name: 'Ali',
    service: 'Currency Exchange',
    avgTime: '1h 20m',
    currentToken: 33,
    serviceTime: '2:40s'
  }

  return (
    <>
      <Card className="p-6 shadow-xl rounded-2xl bg-gradient-to-br from-white to-indigo-50 border border-gray-100 ">
        <CardContent>
          {/* Header */}
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 transition-transform duration-300">
            <Typography variant="h5" className="font-bold text-gray-800 tracking-tight">
              Current Token{' '}
              <span className="text-indigo-600">#{customer.currentToken}</span>
            </Typography>
            <div className="flex items-center gap-2 text-gray-600 mt-2 sm:mt-0">
              <Clock className="w-5 h-5 text-indigo-500" />
              <span className="text-base font-medium">
              Service Time:{' '}
                <span className="text-indigo-600 font-semibold">
                {customer.serviceTime}
              </span>
            </span>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            {/* Customer Name */}
            <div
              className="flex flex-col items-center justify-center p-5 bg-white rounded-xl border border-indigo-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <User2 className="w-8 h-8 text-indigo-500 mb-2" />
              <Typography variant="h6" className="font-semibold text-gray-800">
                {customer.name}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Customer Name
              </Typography>
            </div>

            {/* Service Type */}
            <div
              className="flex flex-col items-center justify-center p-5 bg-white rounded-xl border border-indigo-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <Building2 className="w-8 h-8 text-indigo-500 mb-2" />
              <Typography variant="h6" className="font-semibold text-gray-800">
                {customer.service}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Service Type
              </Typography>
            </div>

            {/* Average Time */}
            <div
              className="flex flex-col items-center justify-center p-5 bg-white rounded-xl border border-indigo-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <Layers className="w-8 h-8 text-indigo-500 mb-2" />
              <Typography variant="h6" className="font-semibold text-gray-800">
                {customer.avgTime}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Avg. Service Time
              </Typography>
            </div>
          </div>

          <Divider className="my-6" />

          {/* Actions Section */}
          <Typography variant="subtitle1" className="font-semibold text-gray-700 mb-4">
            Actions
          </Typography>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="contained"
              className="!capitalize !bg-indigo-500 hover:!bg-indigo-600 shadow-md"
            >
              Call Next
            </Button>
            <Button
              variant="contained"
              className="!capitalize !bg-green-500 hover:!bg-green-600 shadow-md"
            >
              Complete Service
            </Button>
            <Button
              variant="contained"
              className="!capitalize !bg-amber-500 hover:!bg-amber-600 text-white shadow-md"
            >
              Put on Hold
            </Button>
            <Button
              variant="outlined"
              className="!capitalize !border-emerald-400 !text-emerald-600 hover:!bg-emerald-50"
            >
              Customer Arrived
            </Button>

            <Link href={'/service-agent/form/redirect'}>
            <Button
              variant="outlined"
              className="!capitalize !border-red-400 !text-red-600 hover:!bg-red-50"
            >
              Redirect
            </Button>
            </Link>
          </div>
          <div className={'font-bold text-red-600 mt-5'}>Grace Time: 0:59s</div>
        </CardContent>
      </Card>

      <h1 className={'mt-20'}>Current Stats</h1>
      <div className="grid grid-flow-row sm:grid-flow-col auto-cols-fr gap-6 justify-between mt-10 mb-12">

        {stats.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between transform hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="flex items-center justify-between">
                <Icon size={36} className="opacity-90" />
              </div>
              <div className="mt-4">
                <p className="text-lg opacity-90">{item.title}</p>
                <h2 className="text-3xl font-bold">{item.value}</h2>
              </div>
            </div>
          )
        })}
      </div>

    </>
  )
}

export default WorkPanel
