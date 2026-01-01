'use client'

import React, { useEffect } from 'react'
import { Building2 } from 'lucide-react'
import { AlertDialog } from '@/components/ui/alert-dialog.jsx'
import { useLoader } from '@/context/LoaderContext.js'

// Reusable Section component outside return
const Section = ({ title, children }) => (
  <div className="mb-14">
    <div className="flex items-center mb-5">
      <div className="h-6 w-1 rounded-full bg-indigo-600"></div>
      <h2 className="text-2xl font-bold text-gray-800 ml-3">{title}</h2>
    </div>
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      {children}
    </div>
  </div>
)

const AdminDashboard = () => {
  const {setLoading} = useLoader()
  useEffect(() => {
    setLoading(false);
  }, [])

  const counter_stats = [
    { title: 'Total Counters', value: 12, icon: Building2, color: 'from-blue-600 to-blue-700' },
    { title: 'Active Counters', value: 12, icon: Building2, color: 'from-emerald-600 to-emerald-700' },
    { title: 'Inactive Counters', value: 12, icon: Building2, color: 'from-amber-600 to-amber-700' },
    { title: 'Archived Counters', value: 12, icon: Building2, color: 'from-slate-600 to-slate-700' }
  ]

  const agent_stats = [
    { title: 'Total Agents', value: 12, icon: Building2, color: 'from-violet-600 to-violet-700' },
    { title: 'Active Agents', value: 12, icon: Building2, color: 'from-green-600 to-green-700' },
    { title: 'Inactive Agents', value: 12, icon: Building2, color: 'from-rose-600 to-rose-700' },
    { title: 'Archived Agents', value: 12, icon: Building2, color: 'from-gray-600 to-gray-700' }
  ]

  const service_stats = [
    { title: 'Total Services', value: 12, icon: Building2, color: 'from-teal-600 to-teal-700' },
    { title: 'Active Services', value: 12, icon: Building2, color: 'from-green-600 to-green-700' },
    { title: 'Inactive Services', value: 12, icon: Building2, color: 'from-yellow-600 to-yellow-700' },
    { title: 'Archived Services', value: 12, icon: Building2, color: 'from-stone-600 to-stone-700' }
  ]

  const token_stats = [
    { title: 'Total Tokens', value: 12, icon: Building2, color: 'from-cyan-600 to-cyan-700' },
    { title: 'Completed Tokens', value: 12, icon: Building2, color: 'from-green-600 to-green-700' },
    { title: 'Pending Tokens', value: 12, icon: Building2, color: 'from-amber-600 to-amber-700' },
    { title: 'Missed Tokens', value: 12, icon: Building2, color: 'from-rose-600 to-rose-700' }
  ]

  return (
    <div className="p-8 min-h-screen bg-gray-50">

      {/* MAIN HEADER */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800 tracking-tight mb-2">
          DQMS Manager Dashboard
        </h1>
        <p className="text-gray-500 text-lg">
          Welcome back, Manager — here’s an overview of your system
        </p>
      </div>

      {/* COUNTER STATISTICS */}
      <Section title="Counter Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {counter_stats.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between hover:scale-[1.02] transition-transform`}
              >
                <Icon size={36} className="opacity-90" />
                <div className="mt-4">
                  <p className="text-lg opacity-90">{item.title}</p>
                  <h2 className="text-3xl font-bold">{item.value}</h2>
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* SERVICE AGENT STATISTICS */}
      <Section title="Service Agent Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {agent_stats.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between hover:scale-[1.02] transition-transform`}
              >
                <Icon size={36} className="opacity-90" />
                <div className="mt-4">
                  <p className="text-lg opacity-90">{item.title}</p>
                  <h2 className="text-3xl font-bold">{item.value}</h2>
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* SERVICE STATISTICS */}
      <Section title="Service Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {service_stats.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between hover:scale-[1.02] transition-transform`}
              >
                <Icon size={36} className="opacity-90" />
                <div className="mt-4">
                  <p className="text-lg opacity-90">{item.title}</p>
                  <h2 className="text-3xl font-bold">{item.value}</h2>
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* DAILY TOKEN STATISTICS */}
      <Section title="Daily Token Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {token_stats.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between hover:scale-[1.02] transition-transform`}
              >
                <Icon size={36} className="opacity-90" />
                <div className="mt-4">
                  <p className="text-lg opacity-90">{item.title}</p>
                  <h2 className="text-3xl font-bold">{item.value}</h2>
                </div>
              </div>
            )
          })}
        </div>
      </Section>
<AlertDialog/>
    </div>
  )
}

export default AdminDashboard
