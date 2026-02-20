'use client'

import React, { useEffect, useState, useMemo } from 'react'
import {
  Building2,
  Users,
  UserCog,
  UserRound,
  RefreshCcw,
  ArrowUpRight,
  LayoutDashboard
} from 'lucide-react'
import axiosAuth from '@/lib/axios'
import { useLoader } from "@/context/LoaderContext.js"

// Refined Modern Stat Card
const StatCard = ({ title, value, icon: Icon, colorClass, status }) => (
  <div className="relative overflow-hidden group bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

    <div className="flex justify-between items-start mb-6">
      <div className={`p-4 rounded-2xl ${colorClass} bg-opacity-10 text-opacity-100 shadow-inner`}>
        <Icon className={`w-6 h-6`} />
      </div>
    </div>

    <div>
      <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          {value ?? 0}
        </h2>
      </div>
    </div>
  </div>
)

const SectionHeader = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 bg-gray-900 rounded-lg text-white">
      <Icon size={18} />
    </div>
    <h2 className="text-xl font-bold text-gray-800 tracking-tight">{title}</h2>
    <div className="flex-grow h-[1px] bg-gradient-to-r from-gray-200 to-transparent ml-4"></div>
  </div>
)

const AdminDashboard = () => {
  const { setLoading } = useLoader()
  const [data, setData] = useState(null)

  const getData = async () => {
    try {
      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/admin`);
      setData(res.data.adminData);
    } catch (e) {
      console.error("Fetch error:", e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  // Optimized data structure for cleaner rendering
  const sections = useMemo(() => [
    {
      title: 'Branch Network',
      icon: Building2,
      stats: [
        { title: 'Total Branches', value: data?.branch?.total, icon: Building2, color: 'bg-blue-600' },
        { title: 'Active Units', value: data?.branch?.active, icon: Building2, color: 'bg-cyan-500', status: 'Active' },
        { title: 'Inactive Units', value: data?.branch?.inactive, icon: Building2, color: 'bg-slate-400' }
      ]
    },
    {
      title: 'Human Resources',
      icon: Users,
      stats: [
        { title: 'Total Employees', value: data?.employee?.total, icon: UserRound, color: 'bg-emerald-600' },
        { title: 'Active Staff', value: data?.employee?.active, icon: UserRound, color: 'bg-teal-500', status: 'Active' },
        { title: 'On Leave/Inactive', value: data?.employee?.inactive, icon: UserRound, color: 'bg-gray-400' }
      ]
    },
    {
      title: 'Management Layer',
      icon: UserCog,
      stats: [
        { title: 'Total Managers', value: data?.manager?.total, icon: UserCog, color: 'bg-violet-600' },
        { title: 'Active Managers', value: data?.manager?.active, icon: UserCog, color: 'bg-purple-500', status: 'Active' },
        { title: 'Inactive Managers', value: data?.manager?.inactive, icon: UserCog, color: 'bg-rose-400' }
      ]
    }
  ], [data])

  return (
    <div className="min-h-screen bg-[#FDFDFD] p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">


        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <LayoutDashboard className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Admin Dashboard</h1>
              <p className="text-gray-500 font-medium">Enterprise-level DQMS Administration</p>
            </div>
          </div>

          <button
            onClick={getData}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm active:scale-95"
          >
            <RefreshCcw size={16} className="text-indigo-600" />
            Sync Real-time Data
          </button>
        </div>


        <div className="space-y-16">
          {sections.map((section, idx) => (
            <section key={idx} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
              <SectionHeader title={section.title} icon={section.icon} />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {section.stats.map((stat, i) => (
                  <StatCard
                    key={i}
                    title={stat.title}
                    value={stat.value}
                    icon={stat.icon}
                    colorClass={stat.color}
                    status={stat.status}
                  />
                ))}
              </div>
            </section>
          ))}


          <section className="pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <SectionHeader title="Agent Performance" icon={Users} />
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[120px] opacity-20" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                <div className="border-r border-gray-800 pr-4">
                  <p className="text-indigo-400 text-xs font-bold uppercase mb-2">Total Fleet</p>
                  <h3 className="text-4xl font-bold text-dark">{data?.agent?.total || 0}</h3>
                </div>
                <div className="border-r border-gray-800 pr-4">
                  <p className="text-emerald-400 text-xs font-bold uppercase mb-2">Currently Active</p>
                  <h3 className="text-4xl font-bold text-dark">{data?.agent?.active || 0}</h3>
                </div>
                <div>
                  <p className="text-rose-400 text-xs font-bold uppercase mb-2">Inactive/Offline</p>
                  <h3 className="text-4xl font-bold text-dark">{data?.agent?.inactive || 0}</h3>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
