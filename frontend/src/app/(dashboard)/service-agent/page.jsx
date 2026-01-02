'use client'

import React, { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import {
  Building2,
  MonitorDot,
  Layers,
  Users,
  Ticket
} from 'lucide-react'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from '@/lib/axios.js'

const ServiceAgent = () => {

  const { setLoading } = useLoader()

  const [user, setUser] = useState()
  useEffect(() => {
    setLoading(true)
    const userCookie = Cookies.get('user')
    try {
      setUser(JSON.parse(userCookie))
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }
  }, [])

  const [data, setData] = useState()
  const getData = async () => {
    setLoading(true)
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/agent`)
      console.log(res)
      setData(res.data.agentData)
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])


  const stats = [
    { title: 'Total Tokens', value: data?.token?.total, icon: Building2, color: 'from-indigo-500 to-indigo-700' },
    { title: 'Tokens Served (Today)', value: data?.token?.completed, icon: MonitorDot, color: 'from-blue-500 to-blue-700' },
    { title: 'Pending in My Queue', value: data?.token?.pending, icon: Layers, color: 'from-green-500 to-green-700' },
    { title: 'Est. Wait Time (min)', value: '-', icon: Users, color: 'from-orange-500 to-orange-700' },
    { title: 'No Shows (Today)', value: data?.token?.noshow, icon: Ticket, color: 'from-purple-500 to-purple-700' }
  ]


  const serviceGradients = [
    'from-teal-500 to-cyan-600',
    'from-amber-500 to-orange-600',
    'from-violet-500 to-purple-700'
  ]

  return (
    <div
      className=" p-6 shadow-2xl rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 border border-blue-200">

      {/* Header */}

      <div
        className="mb-5 p-6 shadow-2xl rounded-2xl bg-gradient-to-br from-white via-purple-50 to-purple-100 border border-purple-200 bg-white backdrop-blur-md rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-200">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-none">
              {user?.employees?.branch?.name || 'Main Branch'}
            </h1>
            <div className="flex items-center gap-2 mt-2">
          <span
            className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full border border-indigo-100 uppercase tracking-wider">
            Counter {user?.employees?.counter?.number || 'N/A'}
          </span>
            </div>
          </div>
        </div>


      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-10 ">
        {stats.map((item, i) => {
          const Icon = item.icon
          return (
            <div
              key={i}
              className={`p-6 bg-gradient-to-r ${item.color} text-white rounded-2xl shadow-lg hover:scale-[1.02] transition-transform`}
            >
              <Icon size={34} className="opacity-90" />
              <p className="mt-4 text-lg opacity-90">{item.title}</p>
              <h2 className="text-3xl font-bold">{item.value}</h2>
            </div>
          )
        })}
      </div>

      {/* Services Offered */}
      <h1
        className="text-2xl font-bold text-gray-800 mb-6 p-6 shadow-2xl rounded-2xl bg-gradient-to-br from-white via-purple-50 to-purple-100 border border-purple-200">
        Services Offered ({data?.service?.totalServices})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {data?.service?.services.map((service, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-xl bg-gradient-to-br ${serviceGradients[index % serviceGradients.length]}
        text-white hover:scale-[1.03] transition-all duration-300 backdrop-blur-sm`}
          >

            {/* Title Section */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold tracking-wide drop-shadow-sm">
                {service.name}
              </h2>
            </div>

            {/* Stats Block */}
            <div className="space-y-4 bg-white/10 p-4 rounded-xl shadow-inner backdrop-blur-lg">

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium opacity-90">Tokens Today</span>
                <span className="text-lg font-bold">{service.tokensToday}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium opacity-90">Average Time</span>
                <span className="text-lg font-bold">{service.avgTime} min</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium opacity-90">Pending</span>
                <span className="text-lg font-bold">{service.pending}</span>
              </div>
            </div>

          </div>
        ))}
      </div>


    </div>
  )
}

export default ServiceAgent
