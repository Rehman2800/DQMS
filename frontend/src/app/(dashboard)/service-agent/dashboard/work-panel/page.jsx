'use client'

import React, { useEffect, useState } from 'react'
import { Clock, User2, Building2, Layers, MonitorDot } from 'lucide-react'
import { Button, Card, CardContent, Divider, Typography } from '@mui/material'
import Link from 'next/link'
import axios from 'axios'
import useTimer from 'easytimer-react-hook'
import { toast } from 'sonner'
import Cookies from 'js-cookie'
import { useLoader } from '@/context/LoaderContext.js'
import { useRouter } from 'next/navigation'

const WorkPanel = () => {
  const navigate = useRouter()
const {setLoading} = useLoader();

  const [user, setUser] = useState()
  useEffect(() => {
    const userCookies = Cookies.get('user')
    if (!userCookies)
      return
    try {
      setLoading(true)
      setUser(JSON.parse(userCookies))
    } catch (e) {
      console.log(e)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])


  const [counterId, setCounterId] = useState()
  useEffect(() => {
    if (user?.employees) {
      console.log('User Data: ', user)
      setCounterId(user.employees.counter_id)
    }
  }, [user])

  const [stateStatus, setStateStatus] = useState('idle') // idle | running | hold
  const [token, setToken] = useState(null)
  const [queue, setQueue] = useState([])

  //********************************************* Service Time *****************************************
  const [timer, isTargetReached] = useTimer({
    startValues: { seconds: 0, minutes: 0 }, // Start at 0
    updateInterval: 1000, // update every second
    autostart: false // important: do not start automatically
  })

  const { minutes, seconds } = timer.getTimeValues()

  //***************************************** Grace Time ***********************************************
  const [graceTimer] = useTimer({
    startValues: { seconds: 5, minutes: 0 },
    countdown: true,        // <-- required for counting down
    updateInterval: 1000,
    autostart: false
  })
  const { seconds: graceSeconds, minutes: graceMinutes } = graceTimer.getTimeValues()


  //******************************************* Actions *************************************************

  const handleStartOrNext = async () => {
    await getNextToken()

    if (!queue || queue.length === 0) {
      setStateStatus('idle')
      return
    }

    graceTimer.stop()
    graceTimer.start({ startValues: { seconds: 5, minutes: 0 } })

    timer.reset()
    timer.pause()

    setStateStatus('waiting')
  }


  const handleHold = () => {
    timer.pause()
    setStateStatus('hold')
  }

  const handleResume = () => {
    timer.start()
    setStateStatus('running')
  }

  const handleComplete = async (tokenId, newStatus) => {
    try {
      const res = await axios.patch(
        `${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/update/status/${tokenId}`,
        { tokenStatus: newStatus }
      )
    } catch (error) {
      console.error(error)
    }

    await getNextToken()
    timer.reset()
    timer.pause()

    graceTimer.stop()
    graceTimer.start({ startValues: { seconds: 5, minutes: 0 } })

    setStateStatus('waiting')
  }


  const handleCustomerArrived = () => {
    graceTimer.stop()
    setStateStatus('running')
    timer.start()
  }


  const handleNoShow = async (tokenId, newStatus) => {
    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/update/status/${tokenId}`,
        { tokenStatus: newStatus }
      )

      await getNextToken()
    } catch (error) {
      console.error(error)
    }

    graceTimer.start({ startValues: { seconds: 5, minutes: 0 } })

    if (stateStatus === 'waiting') {
      toast.success('Customer didn\'t arrive')
    }

  }

  useEffect(() => {
    if (!token) return
    if (stateStatus === 'waiting' && graceSeconds === 0) {
      handleNoShow(token.id, 'noshow')
    }
  }, [graceSeconds, stateStatus, token])


  //********************************************* API CALLS ************************************************
  const getNextToken = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/next/${counterId}`
      )
      if (res.data.status === true) {
        setToken(res.data.token)
      }
      console.log('Next Token:', res.data)
    } catch (error) {
      setToken(null)
      console.error(error)
    }
  }

  const getQueue = async () => {
    if (!counterId)
      return

    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/queue/${counterId}`
      )
      setQueue(res.data.tokens || [])
      console.log('Queue:', res.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getQueue()
  }, [counterId])

  useEffect(() => {
    getQueue()
  }, [token])

  const stats = [
    {
      title: 'Next Token',
      value: queue?.[0]?.number || '-',
      icon: Building2,
      color: 'from-fuchsia-500 to-purple-600'
    },
    {
      title: 'Next Client',
      value: queue?.[0]?.user
        ? `${queue[0].user.first_name} ${queue[0].user.last_name}`
        : '-',
      icon: User2,
      color: 'from-indigo-500 to-indigo-700'
    },
    {
      title: 'Queue Length',
      value: queue?.length || 0,
      icon: MonitorDot,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'Estimated Time',
      value: '1h 40min',
      icon: Layers,
      color: 'from-emerald-500 to-teal-600'
    }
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
      {/* HEADING CARD */}
      <div className="mb-5 p-6 shadow-2xl rounded-2xl bg-gradient-to-br from-white via-purple-50 to-purple-100 border border-purple-200 bg-white backdrop-blur-md rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="w-full backdrop-blur-md rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-200">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-none">
                {user?.employees?.branch?.name || 'Main Branch'}
              </h1>
              <div className="flex items-center gap-2 mt-2">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full border border-indigo-100 uppercase tracking-wider">
            Counter {user?.employees?.counter?.number || counterId || 'N/A'}
          </span>
                <span className="text-gray-400">•</span>
              </div>
            </div>
          </div>

          {/* Dynamic Status Indicator */}
          <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
            <div className="relative flex h-3 w-3">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
          stateStatus === 'running' ? 'bg-green-400' : stateStatus === 'hold' ? 'bg-amber-400' : 'bg-gray-400'
        }`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${
                stateStatus === 'running' ? 'bg-green-500' : stateStatus === 'hold' ? 'bg-amber-500' : 'bg-gray-500'
              }`}></span>
            </div>
            <span className="text-sm font-bold text-gray-700 uppercase tracking-widest">
        System: {stateStatus}
      </span>
          </div>
        </div>
      </div>
      {/* MAIN CARD */}
      <Card
        className="p-6 shadow-2xl rounded-2xl bg-gradient-to-br from-white via-yellow-50 to-yellow-100 border border-yellow-200">
        <CardContent>
          {/* HEADER */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <Typography variant="h5" className="font-bold text-gray-800 tracking-tight">
              Current Token{' '}
              <span className="text-indigo-600 drop-shadow-md">#{token?.number || ' -'}</span>
            </Typography>

            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-5 h-5 text-indigo-600 drop-shadow-sm" />
              <span className="text-base font-medium">
                Service Time:{' '}
                <span className="text-indigo-700 font-semibold drop-shadow-sm">
                  {`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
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
              <p
                className="text-xl font-semibold text-gray-800">{`${token?.user?.first_name || ''} ${token?.user?.last_name || ''}`}</p>
              <p className="text-sm text-gray-600">Customer Name</p>
            </div>

            {/* Service Type */}
            <div className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-white/90 to-fuchsia-100/60
                backdrop-blur-xl rounded-xl border border-fuchsia-200 shadow-xl hover:shadow-2xl hover:-translate-y-1
                transition-all duration-300">
              <div className="p-3 rounded-full bg-fuchsia-200/70 shadow-inner">
                <Building2 className="w-8 h-8 text-fuchsia-700" />
              </div>
              <p className="text-xl font-semibold text-gray-800">{token?.service?.name || '-'}</p>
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
            {/* START BUTTON */}
            {stateStatus === 'idle' && (
              <Button
                onClick={handleStartOrNext}
                variant="contained"
                disabled={queue?.length === 0}
                className="!capitalize !bg-indigo-600 hover:!bg-indigo-700 shadow-lg"
              >
                Start
              </Button>
            )}

            {/* MARK COMPLETE BUTTON */}
            {stateStatus === 'running' || stateStatus === 'hold' ? (
              <>
                <Button
                  onClick={() => handleComplete(token.id, 'completed')}
                  variant="contained"
                  className="!capitalize !bg-green-600 hover:!bg-green-700 shadow-lg"
                >
                  Mark Complete
                </Button>

                {/* HOLD / RESUME */}
                {stateStatus === 'running' ? (
                  <Button
                    onClick={handleHold}
                    variant="contained"
                    className="!capitalize !bg-amber-500 hover:!bg-amber-600 shadow-lg"
                  >
                    Put on Hold
                  </Button>
                ) : (
                  <Button
                    onClick={handleResume}
                    variant="contained"
                    className="!capitalize !bg-blue-500 hover:!bg-blue-600 shadow-lg"
                  >
                    Resume
                  </Button>
                )}

                {/* REDIRECT */}
                <div onClick={()=>{
                  setLoading(true),
                  navigate.push(`/service-agent/form/redirect/${token?.id}`)
                }}>
                  <Button
                    variant="outlined"
                    className="!capitalize !border-red-500 !text-red-600 hover:!bg-red-50"
                  >
                    Redirect
                  </Button>
                </div>
              </>
            ) : null}

            {/* CUSTOMER ARRIVED BUTTON */}
            {stateStatus === 'waiting' && (
              <Button
                disabled={!token}
                onClick={handleCustomerArrived}
                variant="outlined"
                className="!capitalize !border-emerald-500 !text-emerald-700 hover:!bg-emerald-50"
              >
                Customer Arrived
              </Button>

            )}
            {stateStatus === 'waiting' && token && (
              <div className="font-bold text-red-600 mt-3 tracking-wide">
                Grace Time: {`${graceMinutes.toString().padStart(2, '0')}:${graceSeconds.toString().padStart(2, '0')}`}
              </div>
            )}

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
