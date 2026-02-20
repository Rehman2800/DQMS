'use client'

import React, {useState, useEffect} from 'react'
import {
  Building2, MonitorDot, Layers, Ticket, TrendingUp,
  Clock, CheckCircle2, PlayCircle, Activity, ArrowUpRight
} from 'lucide-react'
import {motion, AnimatePresence} from 'framer-motion'

// --- CHART.JS IMPORTS ---
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js'
import {Line} from 'react-chartjs-2'
import {useLoader} from '@/context/LoaderContext'
import axiosAuth from '@/lib/axios'
import Cookies from 'js-cookie'
import axios from 'axios'
import {useAuth} from "@/hooks/useAuth.js";
import {Skeleton} from "@mui/material";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Filler, Legend
)


const ServiceAgentDashboard = () => {

  const {setLoading} = useLoader();

  const user = useAuth()

  const [data, setData] = useState();
  const getTokensData = async () => {
    if (!user) return

    try {
      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/agent`);
      setData(res.data.agentData)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }


  const [service_token_data, setServiceTokenData] = useState();
  const [queue, setQueue] = useState();
  const [chartHourlyData, setChartData] = useState();

  const [queueSkeleton, setQueueSkeleton] = useState(false)
  const [chartSkeleton, setChartSkeleton] = useState(false)

  const getServiceTokensData = async () => {
    if (!user) return

    try {

      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/token/data`);
      setServiceTokenData(res.data.services)

    } catch (error) {

    } finally {
      setQueueSkeleton(false)
      setChartSkeleton(false)
    }
  }

  const counterId = user?.employees?.counter_id;
  const getQueue = async () => {
    if (!counterId) return

    try {
      setQueueSkeleton(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/queue/${user?.employees?.counter_id}`)
      setQueue(res.data.tokens)
      console.log("Queue Data: ", res)
    } catch (e) {
      console.log(e)
    } finally {
      setQueueSkeleton(false)
    }
  }

  useEffect(() => {
    getQueue()
  }, [counterId]);


  const getChartData = async () => {
    if (!user) return

    try {
      setChartSkeleton(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_DASHBOARD_ENDPOINT}/chart/data`);
      setChartData(res.data.data)
    } catch (e) {
      console.log(e)
    } finally {
      setChartSkeleton(false)
    }
  }

  useEffect(() => {
    getTokensData()
    getChartData()
    getServiceTokensData()
  }, [user.id])


  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {display: false},
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        borderRadius: 10,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {color: '#f1f5f9'},
        ticks: {
          color: '#94a3b8',
          precision: 0, // This removes the decimals (e.g., 1.5 becomes hidden)
          stepSize: 1   // This ensures increments of 1, 2, 3...
        }
      },
      x: {grid: {display: false}, ticks: {color: '#94a3b8'}}
    }
  }

  const chartData = {
    labels: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    datasets: [{
      fill: true,
      label: 'Tokens',
      data: chartHourlyData,
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      borderWidth: 4,
      tension: 0.3,
      pointRadius: 3,
    }]
  }


  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 lg:p-8 font-sans antialiased">
      <div className="max-w-[1500px] mx-auto space-y-8">

        {/* HEADER */}
        <header
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-5">
            <div
              className="h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <Building2 className="text-white w-7 h-7"/>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">{user?.employees?.branch?.name}</h1>
              <p className="text-slate-500 text-sm font-medium">Counter {user?.employees?.counter?.number}</p>
            </div>
          </div>
        </header>

        {/* TOP KPI STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {label: 'Tokens Today', val: data?.token?.total, icon: Ticket, color: 'text-blue-600', bg: 'bg-blue-50'},
            {label: 'Avg Wait', val: '14m', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50'},
            {
              label: 'Completed',
              val: data?.token?.completed,
              icon: CheckCircle2,
              color: 'text-emerald-600',
              bg: 'bg-emerald-50'
            },
            {label: 'pending', val: data?.token?.pending, icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50'},
          ].map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-3xl border border-slate-200 flex items-center gap-4">
              <div className={`h-12 w-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon size={24}/>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-slate-800">{stat.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* MIDDLE SECTION: QUEUE & CHART */}
        {/* MIDDLE SECTION: QUEUE & CHART */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* QUEUE VISUALIZER */}
          <div className="lg:col-span-4">
            {queueSkeleton ? <Skeleton variant="rounded" width="100%" height={550} className="rounded-[2rem]"/>
              : (
                <div
                  className="bg-white rounded-[2rem] border border-slate-200 shadow-sm flex flex-col h-[550px] overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                    <h2 className="font-bold text-slate-800 flex items-center gap-2 text-sm lg:text-base">
                      <Layers className="text-indigo-600" size={18}/> LIVE QUEUE
                    </h2>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">
            Total {queue?.length ?? 0}
          </span>
                  </div>
                  <div className="p-6 overflow-y-auto flex-1 space-y-3 custom-scrollbar">
                    <AnimatePresence mode="popLayout">
                      {queue?.map((ticket, index) => (
                        <motion.div
                          key={ticket.id}
                          layout
                          initial={{opacity: 0, scale: 0.95}}
                          animate={{opacity: 1, scale: 1}}
                          exit={{opacity: 0, x: 20}}
                          className={`p-4 rounded-2xl border ${
                            index === 0
                              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                              : 'bg-white border-slate-100'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-black uppercase">Token # {ticket.number}</p>
                              <p
                                className={`text-[11px] font-medium ${index === 0 ? 'text-indigo-100' : 'text-slate-500'}`}>
                                {ticket.service.name}
                              </p>
                            </div>
                            <p className="font-mono font-black text-sm">{ticket.wait}</p>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
          </div>

          {/* HOURLY TRAFFIC CHART */}
          <div className="lg:col-span-8">
            {chartSkeleton ? (
                <Skeleton variant="rounded" width="100%" height={550} className="rounded-[2rem]"/>
              )
              : (
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm h-[550px] flex flex-col">
                  <div className="mb-8">
                    <h2 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-tight">
                      <TrendingUp size={20} className="text-indigo-600"/> Hourly Traffic Analysis
                    </h2>
                    <p className="text-xs text-slate-400 font-medium mt-1">Real-time token distribution per hour</p>
                  </div>
                  <div className="flex-1 min-h-0 w-full">
                    <Line options={chartOptions} data={chartData}/>
                  </div>
                </div>
              )}
          </div>

        </div>


        {/* BOTTOM SECTION: SERVICE PERFORMANCE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service_token_data?.map((s, i) => (
            <div key={i}
                 className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                  <MonitorDot className="text-slate-400 group-hover:text-indigo-600" size={20}/>
                </div>

              </div>
              <h3 className="font-black text-slate-800 text-sm uppercase tracking-tight mb-4">{s.name}</h3>

              {/* Progress Bar Visual */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full mb-6 overflow-hidden">
                <motion.div
                  initial={{width: 0}}
                  animate={{width: `${(s.entertained / s.total) * 100}%`}}
                  className={`h-full bg-purple-500`}
                />
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Process Time</p>
                  <p className="text-lg font-black text-slate-700">{'-'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Tokens</p>
                  <p className="text-lg font-black text-slate-700">{s.total}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default ServiceAgentDashboard
