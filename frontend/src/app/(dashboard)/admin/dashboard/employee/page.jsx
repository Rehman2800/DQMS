'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@mui/material'
import { Cog, Activity, Building2, ShieldX, Search, EllipsisVertical } from 'lucide-react'

import CustomCard from '@views/card-basic/CustomCard.jsx'

import Link from 'next/link'
import ActiveManager from '@/app/(dashboard)/admin/dialog/ActiveManager.jsx'
import RestoreManager from '@/app/(dashboard)/admin/dialog/RestoreManager.jsx'
import InActiveManager from '@/app/(dashboard)/admin/dialog/InactiveManager.jsx'
import ArchiveManager from '@/app/(dashboard)/admin/dialog/ArchiveManager.jsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink, PaginationNext,
  PaginationPrevious
} from '@components/ui/pagination.jsx'
import Card from '@mui/material/Card'
import MakeEmployee from '@/app/(dashboard)/admin/dialog/MakeEmployee.jsx'
import { useLoader } from '@/context/LoaderContext'
import authAxios from '@/lib/axios.js'
import axiosAuth from "@/lib/axios.js";


const Page = () => {

  const { setLoading } = useLoader();
  setLoading(false)

  const [employeeData, setEmployeeData] = useState([])
  const getEmployees = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employees`);
      console.log("Full Response Object:", res);
      setEmployeeData(res.data.employees)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getEmployees()
  }, [])


  const [search, setSearch] = useState('')
  const [filteredManagers, setFilter] = useState([])

  useEffect(() => {
    if (!search) {
      setFilter(employeeData)
    } else {
      setFilter(
        employeeData.filter((employee) =>
          (`${employee?.user?.first_name} ${employee?.user?.last_name}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${employee?.user?.email}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${employee?.user?.location}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${employee?.branch?.name}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${employee?.role}`).toLowerCase().includes(search.toLowerCase())
        )
      )
    }
  }, [employeeData, search])

  const [triggerRefresh, setTriggerRefresh] = useState(false)
  useEffect(() => {
    getEmployees()
    setTriggerRefresh(false)
  }, [triggerRefresh])

  const [totalEmployees, setTotalEmployees] = useState(0)
  const [activeEmployees, setActiveEmployees] = useState(0)
  const [inActiveEmployees, setInActiveEmployees] = useState(0)
  const [archivedEmployees, setArchivedEmployees] = useState(0)

  useEffect(() => {
    if (!employeeData) return;

    // 1. Set total count
    setTotalEmployees(employeeData.length);

    // 2. Filter and count online employees
    const onlineCount = employeeData.filter((emp) =>
      emp?.user?.status === 'online'
    ).length;

    const offlineCount = employeeData.filter((emp) => {
      return (
        emp?.user?.status === 'offline'
      );

    }).length;

    setActiveEmployees(onlineCount);
    setInActiveEmployees(offlineCount)
  }, [employeeData]);

  useEffect(() => {
    console.log("Active: ", activeEmployees)
  }, [activeEmployees])

  // Dialog Section
  const [managerId, setManagerId] = useState()
  const [activeManagerDialog, setActiveManagerDialog] = useState(false)
  const closeActiveManagerDialog = () => {
    setActiveManagerDialog(false)
    setTriggerRefresh(true)
  }

  const [inActiveManagerDialog, setInActiveManagerDialog] = useState(false)
  const closeInActiveManagerDialog = () => {
    setInActiveManagerDialog(false)
    setTriggerRefresh(true)
  }

  const [archiveManagerDialog, setArchiveManagerDialog] = useState(false)
  const closeArchiveManagerDialog = () => {
    setArchiveManagerDialog(false)
    setTriggerRefresh(true)
  }


  const [userDialog, setUserDialog] = useState(false)
  const closeSearchUserDialog = () => {
    setUserDialog(false)
  }

  const [restoreManagerDialog, setRestoreManagerDialog] = useState()
  const closeRestoreManagerDialog = () => {
    setRestoreManagerDialog(false)
    setTriggerRefresh(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      {/* === Header Section === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">
          Manage Employees
        </h1>
        <p className="text-gray-500">
          Oversee, assign, and manage branch administrators efficiently
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="blue" heading="Total Employees" icon={Building2} number={totalEmployees} />
        <CustomCard color="green" heading="Online Employees" icon={Cog} number={activeEmployees} />
        <CustomCard color="red" heading="Offline Employees" icon={Activity} number={inActiveEmployees} />
      </div>

      {/* === Search + Add Admin Section === */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search branch admins..."
            className="w-72 h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
        </div>
        <div className={'flex'}>

          <Button
            onClick={() => setUserDialog(true)}
            variant="contained"
            color="info"
            sx={{
              borderRadius: '10px',
              textTransform: 'none',
              px: 3,
              py: 1,
              mx: 3,
              background: 'linear-gradient(to right, #2563eb, #1e40af)',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
              '&:hover': {
                background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',
                boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)'
              }
            }}
          >
            Add Employee
          </Button>

          <Button
            onClick={() => setRestoreManagerDialog(true)}
            variant="contained"
            color="info"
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
            Restore Employee
          </Button>
        </div>
        {
          userDialog &&
          <MakeEmployee open={userDialog} onClose={closeSearchUserDialog} />
        }

      </div>

      {/* === Table Section === */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Cog size={22} className="text-blue-600" /> List of Employees </h2>

        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
                <tr>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> name</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> email</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> city</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> role</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> assigned
                    branch
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> status</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {
                  filteredManagers.map((manager, index) => {
                    return (
                      <tr key={manager.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                        <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                        <td
                          className="p-4 text-center text-gray-700 whitespace-nowrap">{`${manager.user.first_name} ${manager.user.last_name}`}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{manager.user.email}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{manager.user.location}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap capitalize">
                          {manager.role.replace('_', ' ')}
                        </td>

                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{`${manager.branch?.name}` ? `${manager?.branch?.name}` : 'none'}
                        </td>

                        {/* status badge */}
                        <td className="p-4 text-center whitespace-nowrap">
                          <span
                            className={`px-3 py-1 text-sm font-semibold rounded-full ${manager.user.status === 'online'
                              ? 'text-green-700 bg-green-100'
                              : 'text-red-700 bg-red-100'
                              }`}
                          >
                            {manager.user.status === 'online' ? 'online' : 'offline'}
                          </span>
                        </td>

                        {/* actions */}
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
                                <Link href={`/admin/forms/change-branch/${manager.id}`}> View Profile</Link>
                              </DropdownMenuItem>


                              <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                                onClick={() => {
                                  setArchiveManagerDialog(true)
                                  setManagerId(manager.id)
                                }}
                              >
                                Archive Employee
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    )
                  })}

                {activeManagerDialog && (
                  <ActiveManager open={activeManagerDialog} onClose={closeActiveManagerDialog} id={managerId} />
                )}

                {inActiveManagerDialog && (
                  <InActiveManager open={inActiveManagerDialog} onClose={closeInActiveManagerDialog} id={managerId} />
                )}

                {archiveManagerDialog && (
                  <ArchiveManager open={archiveManagerDialog} onClose={closeArchiveManagerDialog} id={managerId} />
                )}

                {restoreManagerDialog && (
                  <RestoreManager open={restoreManagerDialog} onClose={closeRestoreManagerDialog} />
                )}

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




      </div>

    </div>
  )
}

export default Page
