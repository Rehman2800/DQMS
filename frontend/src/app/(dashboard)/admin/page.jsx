'use client'

import React, { useEffect, useState } from 'react'
import { Building2, Users, Layers } from 'lucide-react'
import axios from 'axios'
import axiosAuth from '@/lib/axios'

// Sub-component for individual Stat Cards to ensure stability
const StatCard = ({ item }) => {
  const Icon = item.icon
  return (
    <div
      className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg
      flex flex-col justify-between h-40 transform hover:scale-[1.02] transition-transform duration-300`}
    >
      <div className="flex items-center justify-between">
        <Icon size={32} className="opacity-90" />
      </div>
      <div className="mt-auto">
        <p className="text-sm font-medium opacity-80 uppercase tracking-wider">{item.title}</p>
        <h2 className="text-3xl font-bold">{item.value}</h2>
      </div>
    </div>
  )
}

const AdminDashboard = () => {

  const [data, setData] = useState()
  const getData = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/admin`);
      console.log(res)
      setData(res.data.adminData);
    } catch (e) {
      console.log(e)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  const branch_stats = [
    { title: 'Total Branches', value: data?.branch?.total, icon: Building2, color: 'from-blue-600 to-blue-700' },
    { title: 'Active Branches', value: data?.branch?.active, icon: Building2, color: 'from-cyan-500 to-cyan-600' },
    { title: 'Inactive Branches', value: data?.branch?.inactive, icon: Building2, color: 'from-indigo-500 to-indigo-600' }
  ]

  const employee_stats = [
    { title: 'Total Employees', value: data?.employee?.total, icon: Users, color: 'from-emerald-600 to-emerald-700' },
    { title: 'Active Employees', value: data?.employee?.active, icon: Users, color: 'from-teal-500 to-teal-600' },
    { title: 'Inactive Employees', value: data?.employee?.inactive, icon: Users, color: 'from-green-400 to-green-500' }
  ]

  const manager_stats = [
    { title: 'Total Managers', value: data?.manager?.total, icon: Users, color: 'from-violet-600 to-violet-700' },
    { title: 'Active Managers', value: data?.manager?.active, icon: Users, color: 'from-purple-500 to-purple-600' },
    { title: 'Inactive Managers', value: data?.manager?.inactive, icon: Users, color: 'from-fuchsia-500 to-fuchsia-600' }
  ]

  const agent_stats = [
    { title: 'Total Agents', value: data?.agent?.total, icon: Users, color: 'from-amber-500 to-orange-600' },
    { title: 'Active Agents', value: data?.agent?.active, icon: Users, color: 'from-orange-400 to-red-500' },
    { title: 'Inactive Agents', value: data?.agent?.inactive, icon: Users, color: 'from-rose-500 to-rose-600' }
  ]


  return (
    <div className="p-8 min-h-screen bg-gray-50 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800 tracking-tight mb-2">DQMS Admin Dashboard</h1>
        <p className="text-gray-500 text-lg">Welcome back, Admin — here’s an overview of your system</p>
      </div>

      {/* Sections */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Branch Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {branch_stats.map((item, i) => <StatCard key={i} item={item} />)}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Employee Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {employee_stats.map((item, i) => <StatCard key={i} item={item} />)}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Manager Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {manager_stats.map((item, i) => <StatCard key={i} item={item} />)}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Agent Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {agent_stats.map((item, i) => <StatCard key={i} item={item} />)}
        </div>
      </section>

    </div>
  )
}

export default AdminDashboard
