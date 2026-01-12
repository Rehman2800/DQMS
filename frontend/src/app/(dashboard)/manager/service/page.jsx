'use client'

import React, { useEffect, useState } from 'react'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import { Button, Card } from '@mui/material'
import { Cog, Activity, Archive, ShieldX, Search as SearchIcon, EllipsisVertical } from 'lucide-react'
import ArchiveService from '@/app/(dashboard)/manager/service/dialog/ArchiveService.jsx'
import ActiveService from '@/app/(dashboard)/manager/service/dialog/MarkServiceActive.jsx'
import InactiveService from '@/app/(dashboard)/manager/service/dialog/MarkServiceInactive.jsx'
import AddService from '@/app/(dashboard)/manager/service/dialog/AddService.jsx'
import Link from 'next/link'
import axios from 'axios'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import { toast } from 'sonner'
import RestoreService from '@/app/(dashboard)/manager/service/dialog/RestoreService.jsx'
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";

export default function Page() {
  const [user, setUser] = useState()

  useEffect(() => {
    const userCookie = Cookies.get('user');
    try {
      setUser(JSON.parse(userCookie))
    } catch (e) {
      setUser(null)
    }
  }, [])

  const [branchId, setBranchId] = useState()
  useEffect(() => {
    setBranchId(user?.employees?.branch_id)
  }, [user])


  console.log(branchId)
  const [reload, setReload] = useState(false)
  const [serviceId, setServiceId] = useState()

  const [services, setServices] = useState([])

  const getServices = async () => {
    if (!branchId)
      return

    try {
      console.log("Branch ID: ", branchId)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/branch/service/${branchId}`)
      setServices(res.data.services)
      console.log("Services in Branch: ", res)
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
  }

  useEffect(() => {
    getServices()
  }, [branchId])

  const [serviceStats, setStats] = useState({});
  useEffect(() => {
    const totalServices = services.length;
    const activeServices = services.filter((service) => {
      return (
        service.pivot.status === 'active'
      )
    }).length;
    const inactiveServices = services.filter((service) => {
      return (
        service.pivot.status === 'inactive'
      )
    }).length;

    setStats({
      'total': totalServices,
      'active': activeServices,
      'inactive': inactiveServices,
    })

  }, [services])

  useEffect(() => {
    console.log(serviceStats)
  }, [serviceStats])

  useEffect(() => {
    getServices()
    setReload(false)
  }, [reload])

  const [search, setSearch] = useState('')
  const [filteredServices, setFilter] = useState([])
  useEffect(() => {
    console.log("Services in Filter: ", services);
    if (!search) {
      setFilter(services)
    } else {
      setFilter(services?.filter(service =>
        service?.code?.toLowerCase().includes(search.toLowerCase()) ||
        service?.name?.toLowerCase().includes(search.toLowerCase())
      ))
    }

  }, [search, services])


  const [addServiceDialog, setAddServiceDialog] = useState(false)
  const handleServiceDialog = () => {
    setAddServiceDialog(!addServiceDialog)
  }

  //*************************************** Dialog Boxes ************************************************
  const [openActiveDialog, setActiveOpenDialog] = useState(false)
  const closeActiveDialog = () => {
    setActiveOpenDialog(false)
    setReload(true)
  }

  const [openInactiveDialog, setInactiveOpenDialog] = useState(false)
  const closeInactiveDialog = () => {
    setInactiveOpenDialog(false)
    setReload(true)
  }

  const [openArchiveDialog, setArchiveOpenDialog] = useState(false)
  const closeArchiveDialog = () => {
    setArchiveOpenDialog(false)
    setReload(true)
  }

  const [openRestoreDialog, setRestoreDialog] = useState(false)
  const closeRestoreDialog = () => {
    setRestoreDialog(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">

      {/* === Header Section === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">
          Services
        </h1>
        <p className="text-gray-500">
          Overview of all services
        </p>
      </div>

      {/* === Summary Cards Section === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="blue" heading="Total Services" icon={Cog} number={serviceStats.total} />
        <CustomCard color="green" heading="Active Services" icon={Activity} number={serviceStats.active} />
        <CustomCard color="red" heading="Inactive Services" icon={ShieldX} number={serviceStats.inactive} />
        {/* <CustomCard color="grey" heading="Archived Services" icon={Archive} number="3" /> */}
      </div>

      {/* === Search + Add Button Section === */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <SearchIcon className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search services..."
            className="w-72 h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
        </div>
        <div>
          <Button
            className={'mr-3'}
            variant="contained"
            onClick={handleServiceDialog}
            sx={{
              borderRadius: '12px',
              textTransform: 'none',
              px: 4,
              py: 1.5,
              fontWeight: 600,
              fontSize: '0.95rem',
              background: 'linear-gradient(to right, #2563eb, #1e40af)',
              color: '#fff',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',
                boxShadow: '0 6px 18px rgba(37, 99, 235, 0.35)'
              }
            }}
          >
            Add Service
          </Button>

          <Button
            variant="contained"
            onClick={() => setRestoreDialog(true)}
            sx={{
              borderRadius: '12px',
              textTransform: 'none',
              px: 4,
              py: 1.5,
              fontWeight: 600,
              fontSize: '0.95rem',
              background: 'linear-gradient(to right, #059669, #047857)',
              color: '#fff',
              boxShadow: '0 4px 12px rgba(5, 150, 105, 0.25)',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                background: 'linear-gradient(to right, #047857, #065f46)',
                boxShadow: '0 6px 18px rgba(5, 150, 105, 0.35)'
              }
            }}
          >
            Restore Service
          </Button>
        </div>
      </div>

      {/* === Table Section === */}
      <Card
        className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
              <tr>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm">#</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm">Code</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm">Name</th>
                {/*<th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm">Assigned*/}
                {/*  Counters*/}
                {/*</th>*/}
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm">Status</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices?.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 text-center text-gray-500 text-lg font-medium"
                  >
                    <div className="flex flex-col items-center justify-center gap-2">
                      <ShieldX className="h-10 w-10 text-gray-400" />
                      <p>No services available</p>
                    </div>
                  </td>
                </tr>
              ) : (
                !filteredServices ? (<div>No service exists</div>) :
                  filteredServices?.map((service, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100"
                    >
                      <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                      <td className="p-4 text-center text-gray-700">{service?.code}</td>
                      <td className="p-4 text-center text-gray-700">{service?.name}</td>
                      {/*<td className="p-4 text-center text-gray-700"></td>*/}
                      <td className="p-4 text-center whitespace-nowrap">
                        <span
                          className={`px-3 py-1 text-sm font-semibold rounded-full ${service?.pivot?.status === 'active'
                            ? 'text-green-700 bg-green-100'
                            : 'text-red-700 bg-red-100'
                            }`}
                        >
                          {service?.pivot?.status === 'active' ? 'active' : 'inactive'}
                        </span>
                      </td>

                      <td className="p-4 text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-2 hover:bg-blue-50 rounded-full transition-all duration-200">
                              <EllipsisVertical className="h-5 w-5 text-gray-600 hover:text-blue-600" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end"
                            className="w-44 shadow-lg rounded-xl border border-gray-100 bg-white/90 backdrop-blur-sm"
                          >
                            {
                              service?.pivot?.status === 'active'
                                ?
                                <DropdownMenuItem
                                  onClick={() => {
                                    setInactiveOpenDialog(true)
                                    setServiceId(service.id)
                                  }}
                                  className=" w-full rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  Mark Inactive
                                </DropdownMenuItem>
                                :
                                <DropdownMenuItem
                                  onClick={() => {
                                    setActiveOpenDialog(true)
                                    setServiceId(service.id)
                                  }}
                                  className=" w-full rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  Mark Active
                                </DropdownMenuItem>
                            }
                            <DropdownMenuItem
                              onClick={() => {
                                setArchiveOpenDialog(true)
                                setServiceId(service.id)
                              }}
                              className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                              Archive Service
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {
        openActiveDialog && (
          <ActiveService open={openActiveDialog} onClose={closeActiveDialog} serviceId={serviceId} />
        )
      }

      {
        openInactiveDialog && (
          <InactiveService open={openInactiveDialog} onClose={closeInactiveDialog} serviceId={serviceId} />
        )
      }

      {
        openArchiveDialog && (
          <ArchiveService open={openArchiveDialog} onClose={closeArchiveDialog} serviceId={serviceId} />
        )
      }
      {
        openRestoreDialog && (
          <RestoreService open={openRestoreDialog} onClose={closeRestoreDialog} onSuccess={() => {
            setRestoreDialog(false)
            setReload(true)
          }} />

        )
      }

      <AddService open={addServiceDialog} onClose={handleServiceDialog} onSuccess={() => {
        setAddServiceDialog(false)
        setReload(true)
      }} />
    </div>
  )
}


// {%22id%22:2%2C%22first_name%22:%22Abdul%22%2C%22last_name%22:%22Moeez%22%2C%22email%22:%22manager01@gmail.com%22%2C%22gender%22:%22male%22%2C%22date_of_birth%22:%221990-01-01%22%2C%22phone_number%22:%22+92%20300123456789%22%2C%22location%22:%22Lahore%22%2C%22address%22:%22Street#3%22%2C%22profile_pic%22:null%2C%22is_employee%22:1%2C%22status%22:%22online%22%2C%22email_verified_at%22:null%2C%22deleted_at%22:null%2C%22created_at%22:%222025-12-02T06:22:54.000000Z%22%2C%22updated_at%22:%222025-12-02T06:22:54.000000Z%22%2C%22employees%22:{%22id%22:2%2C%22role%22:%22manager%22%2C%22user_id%22:2%2C%22branch_id%22:1%2C%22counter_id%22:null%2C%22deleted_at%22:null%2C%22created_at%22:%222025-12-02T06:22:59.000000Z%22%2C%22updated_at%22:%222025-12-02T06:22:59.000000Z%22}}
