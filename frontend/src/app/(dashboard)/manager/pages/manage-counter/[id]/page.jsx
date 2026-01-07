'use client'

import React, { useEffect, useState } from 'react'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import { Cog, Activity, ShieldX, EllipsisVertical } from 'lucide-react'
import { Button } from '@mui/material'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import Card from '@mui/material/Card'
import axios from 'axios'
import axiosAuth from '@/lib/axios.js'
import { useParams } from 'next/navigation'

import AddService from '@/app/(dashboard)/manager/counter/dialog/AddService.jsx'
import ActiveService from '@/app/(dashboard)/manager/counter/dialog/ActiveService.jsx'
import InActiveService from '@/app/(dashboard)/manager/counter/dialog/InActiveService.jsx'
import OpenCounter from '@/app/(dashboard)/manager/dialog/OpenCounter.jsx'
import CloseCounter from '@/app/(dashboard)/manager/dialog/CloseCounter.jsx'
import ArchiveService from '@/app/(dashboard)/manager/dialog/ArchiveService.jsx'


const ManageCounterPage = () => {
  const params = useParams()
  const counterId = params.id
  const [serviceId, setServiceId] = useState()

  const [counter, setCounter] = useState()
  const getCounter = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/getcounter/${counterId}`)
      setCounter(res.data.counter)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getCounter()
  }, [counterId])

  const [services, setServices] = useState([])
  const getServices = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/counter/services/${counterId}`)
      console.log(res)
      setServices(res.data.counter.services)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getServices()
  }, [])


  const activeServices = services?.filter(s => s.pivot?.service_status === 'active').length || 0;
  const inActiveServices = services?.filter(s => s.pivot?.service_status === 'inactive').length || 0;

  const [openCloseCounterDialog, setOpenCloseCounterDialog] = useState(false)
  const closeCloseCounterDialog = () => {
    setOpenCloseCounterDialog(false)
  }

  const [openOpenCounterDialog, setOpenOpenCounterDialog] = useState(false)
  const closeOpenCounterDialog = () => {
    setOpenOpenCounterDialog(false)
  }


  const [openArchiveServiceDialog, setOpenArchiveServiceDialog] = useState(false)
  const closeArchiveServiceDialog = () => {
    setOpenArchiveServiceDialog(false)
  }

  const [activeServiceDialog, setActiveServiceDialog] = useState(false)
  const closeActiveServiceDialog = () => {
    setActiveServiceDialog(false)
  }

  const [inActiveServiceDialog, setInActiveServiceDialog] = useState(false)
  const closeInActiveServiceDialog = () => {
    setInActiveServiceDialog(false)
  }

  const [addServiceDialog, setAddServiceDialog] = useState(false)
  const closeAddServiceDialog = () => {
    setAddServiceDialog(false)
  }

  const [reload, setReload] = useState(false)
  useEffect(() => {
    setReload(false)
    getCounter()
    getServices()
  }, [reload])

  return (<div className="p-8">
    {/* Page Header */}
    <div
      className="bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 text-white p-8 rounded-2xl shadow-lg mb-10 flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-wide">Manage Counter</h1>
        <p className="text-lg mt-1 opacity-90">
          Counter <span className="font-semibold"># {counter?.number}</span> — Assigned Agents: <span
          className="font-semibold">{counter?.employees[0]?.user
          ? `${counter.employees[0].user.first_name} ${counter.employees[0].user.last_name}`
          : 'none'}</span>
        </p>
      </div>

      <div className="flex gap-3">




        {/*<Button*/}
        {/*  variant="contained"*/}
        {/*  color="error"*/}
        {/*  sx={{*/}
        {/*    borderRadius: '12px', px: 3, py: 1, textTransform: 'none', fontWeight: 600*/}
        {/*  }}*/}
        {/*>*/}
        {/*  Close Booking*/}
        {/*</Button>*/}

        {counter?.status === 'active' ? <Button
          variant="contained"
          className={'bg-yellow-500 hover:bg-yellow-700 text-light'}
          onClick={() => setOpenCloseCounterDialog(true)}
          sx={{
            borderRadius: '12px', px: 3, py: 1, textTransform: 'none', fontWeight: 600
          }}
        >
          Close Counter
        </Button> : <Button
          variant="contained"
          color="success"
          onClick={() => setOpenOpenCounterDialog(true)}
          sx={{
            borderRadius: '12px', px: 3, py: 1, textTransform: 'none', fontWeight: 600
          }}
        >
          Open Counter
        </Button>

        }
      </div>
    </div>

    {/* Statistic Cards */}
    <div className="flex flex-wrap justify-between gap-6 mb-12">
      <CustomCard color="blue" heading="Total Services" icon={Cog} number={services?.length || 0} />
      <CustomCard color="green" heading="Active Services" icon={Activity} number={activeServices} />
      <CustomCard color="red" heading="Inactive Services" icon={ShieldX} number={inActiveServices} />
    </div>

    {/* Services Table */}
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className={'flex justify-between mb-5'}>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Services on This Counter</h3>
        <Button
          onClick={() => {
            setAddServiceDialog(true)
          }}
          className={'mr-3'}
          variant="contained"
          color="primary"
          sx={{
            borderRadius: '10px',
            textTransform: 'none',
            px: 3,
            py: 1,
            background: 'linear-gradient(to right, #2563eb, #1e40af)',
            boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
            '&:hover': {
              background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',
              boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)'
            }
          }}
        >
          + Add Service
        </Button>
      </div>

      <Card
        className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-fixed">
            <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
            <tr>
              <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm w-12">#</th>
              <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm w-32">Code</th>
              <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm w-44">Name</th>
              <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm w-40">Avg Wait Time</th>
              <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm w-32">Status</th>
              <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm w-24">Actions</th>
            </tr>
            </thead>

            <tbody>
            {services?.map((service, index) => (<tr
              key={service?.id || index}
              className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100"
            >
              <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>

              <td className="p-4 text-center text-gray-700">{service.code}</td>

              <td className="p-4 text-center text-gray-700 whitespace-nowrap">
                {service.name}
              </td>

              <td className="p-4 text-center text-gray-700">
                {service?.pivot?.est_wait_time}
              </td>

              <td className="p-4 text-center">
          <span
            className={`px-3 py-1 text-sm font-semibold rounded-full ${service?.pivot?.service_status === 'active' ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}
          >
            {service?.pivot?.service_status}
          </span>
              </td>

              <td className="p-4 text-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="p-2 hover:bg-blue-50 rounded-full transition-all duration-200">
                      <EllipsisVertical className="h-5 w-5 text-gray-600 hover:text-blue-600" />
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="w-44 shadow-lg rounded-xl border border-gray-100 bg-white/90 backdrop-blur-sm"
                  >
                    {/* Active / Inactive Toggle */}
                    {
                      service?.pivot?.service_status === 'active'
                        ?
                        <DropdownMenuItem
                          onClick={() => {
                            setInActiveServiceDialog(true)
                            setServiceId(service.id)
                          }}
                          className=" w-full rounded-lg px-3 py-2 text-sm cursor-pointer">
                          Mark Inactive
                        </DropdownMenuItem>
                        :
                        <DropdownMenuItem
                          onClick={() => {
                            setActiveServiceDialog(true)
                            setServiceId(service.id)
                          }}
                          className=" w-full rounded-lg px-3 py-2 text-sm cursor-pointer">
                          Mark Active
                        </DropdownMenuItem>
                    }

                    {/* Archive */}
                    {/*<DropdownMenuItem*/}
                    {/*  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"*/}
                    {/*  onClick={() => {*/}
                    {/*    setOpenArchiveServiceDialog(true)*/}
                    {/*    setServiceId(service?.pivot?.service_id)*/}
                    {/*  }}*/}
                    {/*>*/}
                    {/*  Archive Service*/}
                    {/*</DropdownMenuItem>*/}
                  </DropdownMenuContent>
                </DropdownMenu>
              </td>
            </tr>))}
            </tbody>
          </table>
        </div>

        {/*{data.length > recordsPerPage && (*/}
        {/*  <div className="flex justify-center items-center py-4 bg-gray-50/70 border-t border-gray-100">*/}
        {/*    <Pagination>*/}
        {/*      <PaginationContent>*/}
        {/*        <PaginationItem>*/}
        {/*          <PaginationPrevious*/}
        {/*            href="#"*/}
        {/*            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}*/}
        {/*            className="hover:bg-blue-100 transition-all"*/}
        {/*          />*/}
        {/*        </PaginationItem>*/}

        {/*        {[...Array(totalPages)].map((_, i) => (*/}
        {/*          <PaginationItem key={i}>*/}
        {/*            <PaginationLink*/}
        {/*              href="#"*/}
        {/*              isActive={currentPage === i + 1}*/}
        {/*              onClick={() => setCurrentPage(i + 1)}*/}
        {/*              className={`rounded-md ${currentPage === i + 1*/}
        {/*                ? 'bg-blue-600 text-white'*/}
        {/*                : 'hover:bg-blue-100 hover:text-blue-700'*/}
        {/*              } transition-all`}*/}
        {/*            >*/}
        {/*              {i + 1}*/}
        {/*            </PaginationLink>*/}
        {/*          </PaginationItem>*/}
        {/*        ))}*/}

        {/*        <PaginationItem>*/}
        {/*          <PaginationNext*/}
        {/*            href="#"*/}
        {/*            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}*/}
        {/*            className="hover:bg-blue-100 transition-all"*/}
        {/*          />*/}
        {/*        </PaginationItem>*/}
        {/*      </PaginationContent>*/}
        {/*    </Pagination>*/}
        {/*  </div>*/}
        {/*)}*/}
      </Card>

      {/* Dialogs */}

      {activeServiceDialog && (
        <ActiveService open={activeServiceDialog} onClose={closeActiveServiceDialog} serviceId={serviceId} counter={counter}
                       onSuccess={() => {
                         setReload(true)
                       }} />)}

      {inActiveServiceDialog && (
        <InActiveService open={inActiveServiceDialog} onClose={closeInActiveServiceDialog} serviceId={serviceId} counter={counter}
                         onSuccess={() => {
                           setReload(true)
                         }} />)}

      {openArchiveServiceDialog && (
        <ArchiveService open={openArchiveServiceDialog} onClose={closeArchiveServiceDialog} counterId={counter?.id}
                        serviceId={serviceId}
                        onSuccess={() => {
                          setReload(true)
                        }} />)}

      {addServiceDialog && (<AddService open={addServiceDialog} onClose={closeAddServiceDialog} onSuccess={() => {
        setReload(true)
        setAddServiceDialog(false)
      }} />)}

      {openOpenCounterDialog && (
        <OpenCounter open={openOpenCounterDialog} onClose={closeOpenCounterDialog} counter={counter}
                     onSuccess={() => {
                       setReload(true)
                     }} />)}

      {openCloseCounterDialog && (
        <CloseCounter open={openCloseCounterDialog} onClose={closeCloseCounterDialog} counter={counter}
                      onSuccess={() => {
                        setReload(true)
                      }} />)}

    </div>
  </div>)
}

export default ManageCounterPage
