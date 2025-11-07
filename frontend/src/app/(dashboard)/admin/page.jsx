'use client'

import React from 'react'
import { Building2, MonitorDot, Layers, Users, Ticket } from 'lucide-react'
import { Button } from '@mui/material'

const AdminDashboard = () => {
  const branch_stats = [
    { title: 'Total Branches', value: 12, icon: Building2, color: 'from-blue-500 to-blue-600' },
    { title: 'Active Branches', value: 12, icon: Building2, color: 'from-emerald-500 to-emerald-600' },
    { title: 'Inactive Branches', value: 12, icon: Building2, color: 'from-amber-500 to-amber-600' },
    { title: 'Archived Branches', value: 12, icon: Building2, color: 'from-slate-500 to-slate-600' }
  ]


  const manager_stats = [
    { title: 'Total Managers', value: 12, icon: Building2, color: 'from-violet-500 to-violet-600' },
    { title: 'Active Managers', value: 12, icon: Building2, color: 'from-green-500 to-green-600' },
    { title: 'Inactive Managers', value: 12, icon: Building2, color: 'from-rose-500 to-rose-600' },
    { title: 'Archived Managers', value: 12, icon: Building2, color: 'from-gray-500 to-gray-600' }
  ]


  const service_stats = [
    { title: 'Total Services', value: 12, icon: Building2, color: 'from-teal-500 to-teal-600' },
    { title: 'Active Services', value: 12, icon: Building2, color: 'from-green-500 to-green-600' },
    { title: 'Inactive Services', value: 12, icon: Building2, color: 'from-yellow-500 to-yellow-600' },
    { title: 'Archived Services', value: 12, icon: Building2, color: 'from-stone-500 to-stone-600' }
  ]



  return (
    <div className="p-8 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 tracking-tight mb-2">
            DQMS Admin Dashboard
          </h1>
          <p className="text-gray-500 text-lg">
            Welcome back, Admin — here’s an overview of your system
          </p>
        </div>

      </div>

      {/* Stats Cards */}
      <h1>Branch Statistics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {branch_stats.map((item, index) => {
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

      <h1>Manager Statistics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {manager_stats.map((item, index) => {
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

      <h1>Service Statistics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {service_stats.map((item, index) => {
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
    </div>
  )
}

export default AdminDashboard
