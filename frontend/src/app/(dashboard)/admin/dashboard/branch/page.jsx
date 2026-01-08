'use client'

import React, {useEffect, useState} from 'react'
import {Button} from '@mui/material'
import {Building2, Activity, ShieldX, Archive, Search, EllipsisVertical} from 'lucide-react'
import Link from 'next/link'

import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import ArchiveBranch from '@/app/(dashboard)/admin/dialog/ArchiveBranch.jsx'
import MarkBranchActive from '@/app/(dashboard)/admin/dialog/MarkBranchActive.jsx'
import MarkBranchInactive from '@/app/(dashboard)/admin/dialog/MarkBranchInactive.jsx'
import RestoreBranch from '@/app/(dashboard)/admin/dialog/RestoreBranch.jsx'
import axios from 'axios'
import Card from '@mui/material/Card'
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
import {useRouter} from 'next/navigation'
import axiosAuth from '@/lib/axios.js'
import Cookies from 'js-cookie'
import {useLoader} from "@/context/LoaderContext.js";

export default function Page() {
  const {setLoading} = useLoader()
  const navigate = useRouter()

  const userCookie = Cookies.get('user')
  const [users, setUser] = useState()
  useEffect(() => {
    try {
      setUser(JSON.parse(userCookie))
    } catch (e) {
      setUser(null)
    }
  }, [])


  const recordsPerPage = 10
  const [currentPage, setCurrentPage] = useState()

  const [search, setSearch] = useState('')
  const [branchData, setBranchData] = useState([])
  const getBranches = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/branch`)
      setBranchData(res.data.branches)
      console.log('Data: ', res.data)
    } catch (error) {
      console.error(error)
    }
  }


  const [triggerRefresh, setTriggerRefresh] = useState(false)
  useEffect(() => {
    getBranches()
    setTriggerRefresh(false)
  }, [triggerRefresh])

  const [selectedBranchId, setBranchId] = useState(null)

  const [activeBranches, setActiveBranches] = useState(0)
  const [inActiveBranches, setInActiveBranches] = useState(0)
  const [archivedBranches, setArchivedBranches] = useState(0)

  useEffect(() => {
    let active = 0
    let inActive = 0
    let archived = 0
    const calculateBranchStatusCount = () => {
      branchData.forEach((branch) => {

        if (branch.status === 'active') {
          active++
        } else if (branch.status === 'inactive') {
          inActive++
        }

        if (branch.deleted_at !== null) {
          archived++
        }
      })
    }

    calculateBranchStatusCount()
    setActiveBranches(active)
    setInActiveBranches(inActive)
    setArchivedBranches(archived)
  }, [branchData])

  const data = branchData
  const totalPages = branchData.length

  const [filteredBranches, setFilter] = useState([])

  useEffect(() => {
    if (!search) {
      setFilter(branchData)
    } else {
      setFilter(
        branchData.filter((branch) =>
          branch.name.toLowerCase().includes(search.toLowerCase()) ||
          branch.code.toLowerCase().includes(search.toLowerCase())
        )
      )
    }
  }, [branchData, search])


  const [archiveBranchDialog, setArchiveBranchDialog] = useState(false)
  const closeArchiveBranchDialog = () => {
    setArchiveBranchDialog(false)
    setTriggerRefresh(true)
  }

  const [markActiveDialog, setMarkActiveDialog] = useState(false)
  const closeMarkActiveDialog = () => {
    setMarkActiveDialog(false)
    setTriggerRefresh(true)
  }

  const [markInactiveDialog, setMarkInactiveDialog] = useState(false)
  const closeMarkInactiveDialog = () => {
    setMarkInactiveDialog(false)
    setTriggerRefresh(true)
  }

  const [restoreBranchDialog, setRestoreBranchDialog] = useState()
  const closeRestoreBranchDialog = () => {
    setRestoreBranchDialog(false)
    setTriggerRefresh(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      {/* === Header Section === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">
          Manage Branches
        </h1>
        <p className="text-gray-500">
          Oversee all branches, monitor their status, and perform quick actions
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="blue" heading="Total Branches" icon={Building2} number={branchData.length}/>
        <CustomCard color="green" heading="Active Branches" icon={Activity} number={activeBranches}/>
        <CustomCard color="red" heading="Inactive Branches" icon={ShieldX} number={inActiveBranches}/>
        {/* <CustomCard color="gray" heading="Archived Branches" icon={Archive} number={archivedBranches} /> */}
      </div>

      {/* === Search + Add Button Section === */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20}/>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-72 h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
        </div>

        <div className={'flex'}>
          <div onClick={() => {
            setLoading(true),
              navigate.push("/admin/forms/add-branch")
          }}>
            <Button
              variant="contained"
              color="primary"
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
              + Add Branch
            </Button>
          </div>

          <Button
            variant="contained"
            color="primary"
            onClick={() => setRestoreBranchDialog(true)}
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
            Restore Branch
          </Button>


        </div>
      </div>

      {/* === Table Section === */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Building2 size={22} className="text-blue-600"/> List of Branches
        </h2>


        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
              <tr>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> code</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> name</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> city</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> branch
                  admin
                </th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> total
                  counters
                </th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> status</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Action</th>

              </tr>
              </thead>

              <tbody>
              {
                filteredBranches.map((branch, index) => {
                  return (
                    <tr key={branch.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                      <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">{branch.code}</td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">{branch.name}</td>
                      <td
                        className="p-4 text-center text-gray-700 whitespace-nowrap capitalize">{branch.city}</td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">

                        {branch.employees.map((emp, i) => (
                          emp.role === 'manager' && (
                            <span key={emp.id}>{emp.user.first_name} {emp.user.last_name}</span>
                          )
                        ))}

                      </td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">{branch.counters.length}
                      </td>

                      {/* status badge */}
                      <td className="p-4 text-center whitespace-nowrap">
                          <span
                            className={`px-3 py-1 text-sm font-semibold rounded-full ${branch.status === 'active'
                              ? 'text-green-700 bg-green-100'
                              : 'text-red-700 bg-red-100'
                            }`}
                          >
                            {branch.status === 'active' ? 'Active' : 'Inactive'}
                          </span>
                      </td>

                      {/* actions */}
                      <td className="p-4 text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-2 hover:bg-blue-50 rounded-full transition-all duration-200">
                              <EllipsisVertical className="h-5 w-5 text-gray-600 hover:text-blue-600"/>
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
                                  navigate.push(`/admin/forms/update-branch/${branch.id}`)
                              }}> Edit Branch
                              </div>
                            </DropdownMenuItem>
                            {
                              branch.status === 'active' ?
                                <DropdownMenuItem onClick={() => {
                                  setMarkInactiveDialog(true)
                                  setBranchId(branch.id)
                                }}
                                                  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  Mark Inactive
                                </DropdownMenuItem> :
                                <DropdownMenuItem
                                  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                                  onClick={() => {
                                    setMarkActiveDialog(true)
                                    setBranchId(branch.id)
                                  }}>
                                  Mark Active
                                </DropdownMenuItem>
                            }

                            <DropdownMenuItem
                              className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                              onClick={() => {
                                setArchiveBranchDialog(true)
                                setBranchId(branch.id)
                              }}>
                              Archive Branch
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  )
                })}

              {
                restoreBranchDialog && (
                  <RestoreBranch open={restoreBranchDialog} onClose={closeRestoreBranchDialog}/>
                )
              }
              {markActiveDialog && (
                <MarkBranchActive open={markActiveDialog} onClose={closeMarkActiveDialog} id={selectedBranchId}/>
              )}

              {markInactiveDialog && (
                <MarkBranchInactive open={markInactiveDialog} onClose={closeMarkInactiveDialog} id={selectedBranchId}/>
              )}

              {archiveBranchDialog && (
                <ArchiveBranch open={archiveBranchDialog} onClose={closeArchiveBranchDialog} id={selectedBranchId}/>
              )}

              </tbody>
            </table>
          </div>

          {data.length > recordsPerPage && (
            <div className="flex justify-center items-center py-4 bg-gray-50/70 border-t border-gray-100">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      className="hover:bg-blue-100 transition-all"
                    />
                  </PaginationItem>

                  {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink
                        href="#"
                        isActive={currentPage === i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`rounded-md ${currentPage === i + 1
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-blue-100 hover:text-blue-700'
                        } transition-all`}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      className="hover:bg-blue-100 transition-all"
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </Card>

      </div>
    </div>
  )
}

const DialogBoxes = () => {

}
