'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { Button } from '@mui/material'
import { Building2, Activity, ShieldX, Archive, Search, EllipsisVertical } from 'lucide-react'
import Link from 'next/link'

import CustomCard from '@views/card-basic/CustomCard.jsx'
import ArchiveCounter from '@/app/(dashboard)/manager/dialog/ArchiveCounter.jsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import Card from '@mui/material/Card'
import axios from 'axios'
import Cookies from 'js-cookie'
import { useLoader } from '@/context/LoaderContext'
import { useRouter } from 'next/navigation'
import axiosAuth from "@/lib/axios.js";

export default function Page() {
  const navigate = useRouter();
  const { setLoading } = useLoader()


  const [user, setUser] = useState(() => {
    const userCookie = Cookies.get('user');
    try {
      return userCookie ? JSON.parse(userCookie) : null;
    } catch (e) {
      return null;
    }
  });


  const [branchId, setBranchId] = useState()
  useEffect(() => {
    setBranchId(user.employees.branch_id)
  }, [user])


  const [counters, setCounters] = useState([])
  const getCounters = async () => {
    if (!branchId)
      return

    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/counters/${branchId}`)
      console.log("Counter Data:", res)
      setCounters(res.data.counter)
    } catch (error) {
      console.error(error.response.data.message)
    }
  }

  useEffect(() => {
    getCounters()
  }, [branchId])


  const counterStats = useMemo(() => {
    const active = counters.filter(a => a.status === 'active').length
    return {
      total: counters.length,
      active: active,
      inactive: counters.length - active
    }
  }, [counters])

  const [openDialog, setOpenDialog] = useState(false)
  const [dialogLabel, setDialogLabel] = useState('')

  const handleDialog = (open, label) => {
    setOpenDialog(open)
    setDialogLabel(label)
  }

  const closeDialog = () => {
    setOpenDialog(false)
    setDialogLabel('')
  }

  const [counter, setCounter] = useState()
  const [openArchiveDialog, setOpenArchiveDialog] = useState(false)

  const closeArchiveDialog = () => {
    setOpenArchiveDialog(false)
  }

  const [reload, setReload] = useState(false)

  const onSuccess = () => {
    setReload(true)
  }

  useEffect(() => {
    getCounters()
    setReload(false)
  }, [reload])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      {/* === Header Section === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">
          Manage Counters
        </h1>
        <p className="text-gray-500">
          Monitor all counters, their status, and quick actions
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="blue" heading="Total Counters" icon={Building2} number={counterStats.total} />
        <CustomCard color="green" heading="Active Counters" icon={Activity} number={counterStats.active} />
        <CustomCard color="red" heading="Inactive Counters" icon={ShieldX} number={counterStats.inactive} />
        {/* <CustomCard color="gray" heading="Archived Counters" icon={Archive} number="2" /> */}
      </div>

      {/* === Search + Add Button Section === */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search counters..."
            className="w-72 h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
        </div>
        <div>

          <div onClick={() => {
            setLoading(true),
              navigate.push('/manager/counter/form/add-counter')
          }}>
            <Button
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
              + Add Counter
            </Button>
          </div>
        </div>
      </div>

      {/* === Table Section === */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Building2 size={22} className="text-blue-600" /> List of Counters
        </h2>

        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
                <tr>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> counter
                    number
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> service
                    agents
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> services
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> total
                    tokens
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> total wait
                    time
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> avg wait
                    time
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> status</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {
                  counters?.map((counter, index) => {
                    return (
                      <tr key={counter?.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                        <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                        <td
                          className="p-4 text-center text-gray-700 whitespace-nowrap">{counter?.number}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">
                          {counter?.employees[0]?.user
                            ? `${counter.employees[0].user.first_name} ${counter.employees[0].user.last_name}`
                            : 'none'}
                        </td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{counter?.services?.length}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{50}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{'3 hr'}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{'10 min'}</td>

                        <td>
                          <span
                            className={`px-3 py-1 text-sm font-semibold rounded-full ${counter?.status === 'active'
                              ? 'text-green-700 bg-green-100'
                              : 'text-red-700 bg-red-100'
                              }`}
                          >
                            {counter.status === 'active' ? 'active' : 'inactive'}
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

                              <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                <div onClick={() => {
                                  setLoading(true),
                                    navigate.push(`/manager/pages/manage-counter/${counter.id}`)
                                }}>Manage Counter</div>
                              </DropdownMenuItem>

                              {/* <DropdownMenuItem
                              className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                              onClick={
                                () => {
                                  setOpenArchiveDialog(true)
                                  setCounter(counter)
                                }}
                            >
                              Archive Counter
                            </DropdownMenuItem> */}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    )
                  })}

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

        {openArchiveDialog && (
          <ArchiveCounter open={openArchiveDialog} onClose={closeArchiveDialog} counter={counter} onSuccess />
        )}
      </div>
    </div>
  )
}
