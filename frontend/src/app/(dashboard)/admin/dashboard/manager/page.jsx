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
import axios from 'axios'
import AssignBranch from '@/app/(dashboard)/admin/dialog/AssignBranch.jsx'
import MakeManager from '@/app/(dashboard)/admin/dialog/MakeEmployee.jsx'
import { useLoader } from '@/context/LoaderContext.js'
import { useRouter } from 'next/navigation'
import axiosAuth from "@/lib/axios.js";


const Page = () => {


  const [managerData, setManagerData] = useState([])
  const {setLoading} = useLoader();
  const navigate = useRouter()


  const getBranches = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/managers`)
      console.log(res.data)
      setManagerData(res.data.managers)
    } catch (error) {
      console.log(error)
    }
  }

  const [search, setSearch] = useState('')
  const [filteredManagers, setFilter] = useState([])

  useEffect(() => {
    if (!search) {
      setFilter(managerData)
    } else {
      setFilter(
        managerData.filter((manager) =>
          (`${manager?.user?.first_name} ${manager?.user?.last_name}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${manager?.user?.email}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${manager?.user?.location}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${manager?.branch?.name}`).toLowerCase().includes(search.toLowerCase())
        )
      )
    }
  }, [managerData, search])

  const [triggerRefresh, setTriggerRefresh] = useState(false)
  useEffect(() => {
    getBranches()
    setTriggerRefresh(false)
  }, [triggerRefresh])

  const [totalManagers, setTotalManagers] = useState(0)
  const [activeManagers, setActiveManagers] = useState(0)
  const [inActiveManagers, setInActiveManagers] = useState(0)
  const [archivedManagers, setArchivedManagers] = useState(0)

  useEffect(() => {
    let total = 0
    let active = 0
    let inActive = 0
    let archived = 0
    const calculateBranchStatusCount = () => {
      managerData.forEach((manager) => {

        total++

        if (manager.status === 'active') {
          active++
        } else if (manager.status === 'inactive') {
          inActive++
        }

        if (manager.deleted_at !== null) {
          archived++
        }
      })
    }

    calculateBranchStatusCount()
    setTotalManagers(total)
    setActiveManagers(active)
    setInActiveManagers(inActive)
    setArchivedManagers(archived)
  }, [managerData])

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
          Manage Managers
        </h1>
        <p className="text-gray-500">
          Oversee, assign, and manage branch administrators efficiently
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="blue" heading="Total Managers" icon={Building2} number={totalManagers} />
        <CustomCard color="green" heading="Active Managers" icon={Cog} number={activeManagers} />
        <CustomCard color="red" heading="Inactive Managers" icon={Activity} number={inActiveManagers} />
        {/* <CustomCard color="gray" heading="Archived Managers" icon={ShieldX} number={archivedManagers} /> */}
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
        {/*<div className={'flex'}>*/}

        {/*  <Button*/}
        {/*    onClick={() => setUserDialog(true)}*/}
        {/*    variant="contained"*/}
        {/*    color="info"*/}
        {/*    sx={{*/}
        {/*      borderRadius: '10px',*/}
        {/*      textTransform: 'none',*/}
        {/*      px: 3,*/}
        {/*      py: 1,*/}
        {/*      mx: 3,*/}
        {/*      background: 'linear-gradient(to right, #2563eb, #1e40af)',*/}
        {/*      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',*/}
        {/*      '&:hover': {*/}
        {/*        background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',*/}
        {/*        boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)'*/}
        {/*      }*/}
        {/*    }}*/}
        {/*  >*/}
        {/*    Add Manager*/}
        {/*  </Button>*/}

        {/*  <Button*/}
        {/*    onClick={() => setRestoreManagerDialog(true)}*/}
        {/*    variant="contained"*/}
        {/*    color="info"*/}
        {/*    sx={{*/}
        {/*      borderRadius: '10px',*/}
        {/*      textTransform: 'none',*/}
        {/*      px: 3,*/}
        {/*      py: 1,*/}
        {/*      background: 'linear-gradient(to right, #2563eb, #1e40af)',*/}
        {/*      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',*/}
        {/*      '&:hover': {*/}
        {/*        background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',*/}
        {/*        boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)'*/}
        {/*      }*/}
        {/*    }}*/}
        {/*  >*/}
        {/*    Restore Manager*/}
        {/*  </Button>*/}
        {/*</div>*/}
        {
          userDialog &&
          <MakeManager open={userDialog} onClose={closeSearchUserDialog} />
        }

      </div>

      {/* === Table Section === */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Cog size={22} className="text-blue-600" /> List of Managers </h2>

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
                        <td
                          className="p-4 text-center text-gray-700 whitespace-nowrap">{manager.user.location}</td>

                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{manager?.branch?.name}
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
                              {manager.branch_id ?
                                <DropdownMenuItem
                                  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  <div onClick={()=>{
                                    setLoading(true),
                                    navigate.push(`/admin/forms/change-branch/${manager.id}`)
                                  }} > Change Branch</div>
                                </DropdownMenuItem>
                                :
                                <DropdownMenuItem
                                  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  <Link href={`/admin/forms/assign-branch/${manager.id}`}> Assign Branch</Link>
                                </DropdownMenuItem>
                              }

                              {/* <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                                onClick={() => {
                                  setArchiveManagerDialog(true)
                                  setManagerId(manager.id)
                                }}
                              >
                                Archive Manager
                              </DropdownMenuItem> */}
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
