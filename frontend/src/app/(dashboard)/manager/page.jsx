'use client'

import React, { useEffect, useState } from 'react'
import {
  Building2,
  Users,
  Settings2,
  Ticket,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  Clock3,
  UserCheck
} from 'lucide-react'
import { AlertDialog } from '@/components/ui/alert-dialog.jsx'
import { useLoader } from '@/context/LoaderContext.js'
import axiosAuth from '@/lib/axios.js'


const StatCard = ({ title, value, icon: Icon, colorClass, trend }) => (
  <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-2xl ${colorClass} bg-opacity-10 text-opacity-100`}>
        <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">
          <ArrowUpRight size={12} className="mr-1" /> {trend}
        </span>
      )}
    </div>
    <div className="mt-6">
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900 mt-1">{value || 0}</h3>
    </div>
  </div>
)

// Section wrapper with modern typography
const Section = ({ title, description, children }) => (
  <div className="mb-12">
    <div className="mb-6">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
        {title}
      </h2>
      {description && <p className="text-sm text-gray-500 mt-1 ml-4">{description}</p>}
    </div>
    {children}
  </div>
)

const AdminDashboard = () => {
  const { setLoading } = useLoader()
  const [data, setData] = useState()

  const getData = async () => {
    try {
      setLoading(true)
      const res = await axiosAuth(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/manager`);
      console.log("Dashboard Data: ", res.data.managerData)
      setData(res.data.managerData);
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="p-6 lg:p-10 min-h-screen bg-[#F9FAFB]">

      {/* 1. TOP HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Manager Dashboard
          </h1>
          <p className="text-gray-500 font-medium">
            Branch Overview & Operational Real-time Stats
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={getData}
            className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all shadow-sm"
          >
            Refresh Data
          </button>
        </div>
      </div>

      {/* 2. DAILY TOKEN STATISTICS (PRIORITY INFO) */}
      <Section title="Token Traffic" description="Real-time monitoring of customer flow and service completion.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Today's Tokens"
            value={data?.token?.total}
            icon={Ticket}
            colorClass="bg-indigo-600"

          />
          <StatCard
            title="Completed"
            value={data?.token?.completed}
            icon={CheckCircle2}
            colorClass="bg-emerald-600"
          />
          <StatCard
            title="Pending"
            value={data?.token?.pending}
            icon={Clock3}
            colorClass="bg-amber-600"
          />
        </div>
      </Section>

      {/* 3. GRID FOR AGENTS & COUNTERS (TWO COLUMN LAYOUT) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">

        {/* COUNTER STATISTICS */}
        <Section title="Counter Management">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Building2 size={24}/></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Total</p>
                <p className="text-xl font-bold">{data?.counter?.total}</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Activity size={24}/></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Active</p>
                <p className="text-xl font-bold text-emerald-600">{data?.counter?.active}</p>
              </div>
            </div>
          </div>
        </Section>

        {/* AGENT STATISTICS */}
        <Section title="Agent Activity">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Users size={24}/></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Total Agents</p>
                <p className="text-xl font-bold">{data?.agent?.total}</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-xl"><UserCheck size={24}/></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Online Now</p>
                <p className="text-xl font-bold text-green-600">{data?.agent?.active}</p>
              </div>
            </div>
          </div>
        </Section>

      </div>

      {/* 4. SERVICE CONFIGURATION OVERVIEW */}
      <Section title="Service Performance" description="Configuration status of available branch services.">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Settings2 size={24} />
              </div>
              <span className="font-semibold text-gray-700">Services Total</span>
            </div>
            <span className="text-2xl font-bold">{data?.service?.total}</span>
          </div>

          <div className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-3xl flex items-center justify-between text-emerald-700">
            <span className="font-semibold">Active Services</span>
            <span className="text-2xl font-bold">{data?.service?.active}</span>
          </div>

          <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-3xl flex items-center justify-between text-amber-700">
            <span className="font-semibold">Inactive</span>
            <span className="text-2xl font-bold">{data?.service?.inactive}</span>
          </div>
        </div>
      </Section>

      <AlertDialog />
    </div>
  )
}

export default AdminDashboard
