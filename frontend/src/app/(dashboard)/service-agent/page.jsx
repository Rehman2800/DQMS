'use client'

import React, { useState,useEffect } from 'react'
import Cookies from 'js-cookie'
import {
  Building2,
  MonitorDot,
  Layers,
  Users,
  Ticket
} from 'lucide-react'
import { useLoader } from '@/context/LoaderContext'

const ServiceAgent = () => {

  const { setLoading } = useLoader();
  useEffect(() => {
    setLoading(false)
  }, [])

  const [user, setUser] = useState();
  useEffect(() => {
    setLoading(false)
    const userCookie = Cookies.get('user');
    try {
      setUser(JSON.parse(userCookie));
    } catch (e) {
      console.log(e)
    }
  }, []);

  const [currentAgentStatus, setCurrentAgentStatus] = useState('Available')

  const [queue] = useState([
    { id: 1, number: 'A03', service: 'New Account Opening', status: 'Waiting' },
    { id: 2, number: 'A04', service: 'Deposits/Withdrawals', status: 'Waiting' }
  ])

  const stats = [
    { title: 'Total Tokens', value: 12, icon: Building2, color: 'from-indigo-500 to-indigo-700' },
    { title: 'Tokens Served (Today)', value: 48, icon: MonitorDot, color: 'from-blue-500 to-blue-700' },
    { title: 'Pending in My Queue', value: queue.length, icon: Layers, color: 'from-green-500 to-green-700' },
    { title: 'Est. Wait Time (min)', value: 4, icon: Users, color: 'from-orange-500 to-orange-700' },
    { title: 'No Shows (Today)', value: 89, icon: Ticket, color: 'from-purple-500 to-purple-700' }
  ]

  const services = [
    { name: 'Cash Deposit', tokensToday: 40, avgTime: 3, pending: 5 },
    { name: 'Cash Withdrawal', tokensToday: 32, avgTime: 4, pending: 2 },
    { name: 'Account Opening', tokensToday: 15, avgTime: 10, pending: 3 }
  ]

  const serviceGradients = [
    'from-teal-500 to-cyan-600',
    'from-amber-500 to-orange-600',
    'from-violet-500 to-purple-700'
  ]

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gray-50">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Agent Dashboard (Counter {user?.employees?.counter_id})
        </h1>
        <p className="text-gray-500 mt-1">
          Manage your queue efficiently and serve customers.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-10">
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
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Services Offered ({services.length})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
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
