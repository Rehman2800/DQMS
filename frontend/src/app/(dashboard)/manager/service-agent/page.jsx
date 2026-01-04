'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@mui/material'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import { Cog, Activity, Search, EllipsisVertical } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import Link from 'next/link'
import Card from '@mui/material/Card'
import axios from 'axios'
import Cookies from 'js-cookie'

import ArchiveAgent from '@/app/(dashboard)/manager/service-agent/dialog/ArchiveAgent.jsx'
import AddServiceAgent from '@/app/(dashboard)/manager/service-agent/dialog/AddServiceAgent.jsx'
import RestoreAgent from '@/app/(dashboard)/manager/service-agent/dialog/RestoreAgent.jsx'


import { useLoader } from '@/context/LoaderContext'
import { useRouter } from 'next/navigation'

export default function Page() {
  const navigate = useRouter()
  const [user, setUser] = useState(() => {
    const userCookie = Cookies.get('user')
    try {
      return userCookie ? JSON.parse(userCookie) : null
    } catch (e) {
      return null
    }
  })

  // Now branchId will have data on the very first render
  const [branchId, setBranchId] = useState(user?.employees?.branch_id)

  useEffect(() => {
    console.log('UserData: ', user)
  }, [user])

  const { setLoading } = useLoader()

  const [agents, setAgents] = useState([])

  const getAgents = async () => {
    try {
      setLoading(true)

      const res = await axios.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/agents/${branchId}`)
      console.log(res.data)
      setAgents(res.data.agents)
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }

  }

  useEffect(() => {
    getAgents()
  }, [])


  const [search, setSearch] = useState()
  const [filteredAgents, setFilteredAgents] = useState()
  useEffect(() => {

    if (!search) {
      setFilteredAgents(agents)
    } else {

      const filter = agents.filter((agent) => {
        return (
          `${agent?.user?.first_name}`.toLowerCase().includes(search?.toLowerCase()) ||
          `${agent?.user?.last_name}`.toLowerCase().includes(search?.toLowerCase()) ||
          `${agent?.user?.email}`.toLowerCase().includes(search?.toLowerCase()) ||
          `${agent?.user?.location}`.toLowerCase().includes(search?.toLowerCase())
        )
      })
      setFilteredAgents(filter)
    }

  }, [search, agents])


  const [reload, setReload] = useState(false)
  useEffect(() => {
    getAgents()
    setReload(false)
  }, [reload])

  const [agentId, setAgentId] = useState()
  const [openDialog, setOpenDialog] = useState(false)
  const closeDialog = () => {
    setOpenDialog(false)
    setReload(false)
  }

  const [searchUserDialog, setSearchUserDialog] = useState(false)
  const closeSearchUserDialog = () => {
    setSearchUserDialog(false)
  }

  const [restoreDialog, setRestoreDialog] = useState(false)
  const closeRestoreDialog = () => {
    setRestoreDialog(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      {/* === Header Section === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">
          Service Agents
        </h1>
        <p className="text-gray-500">
          Overview of all service agents
        </p>
      </div>

      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="purple" heading="Total Agents" icon={Cog} number="3" />
        <CustomCard color="green" heading="Online Agents" icon={Cog} number="2" />
        <CustomCard color="red" heading="Offline Agents" icon={Cog} number="2" />
        {/* <CustomCard color="gray" heading="Archived Agents" icon={Activity} number="1" /> */}
      </div>

      {/* === Search + Add Button Section === */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search agents..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-72 h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
        </div>

        <div>
          {/*<Button*/}
          {/*  className={'mr-3'}*/}
          {/*  variant="contained"*/}
          {/*  onClick={() => setSearchUserDialog(true)}*/}
          {/*  sx={{*/}
          {/*    borderRadius: '12px',*/}
          {/*    textTransform: 'none',*/}
          {/*    px: 4,*/}
          {/*    py: 1.5,*/}
          {/*    fontWeight: 600,*/}
          {/*    fontSize: '0.95rem',*/}
          {/*    background: 'linear-gradient(to right, #2563eb, #1e40af)',*/}
          {/*    color: '#fff',*/}
          {/*    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',*/}
          {/*    transition: 'all 0.3s ease-in-out',*/}
          {/*    '&:hover': {*/}
          {/*      background: 'linear-gradient(to right, #1d4ed8, #1e3a8a)',*/}
          {/*      boxShadow: '0 6px 18px rgba(37, 99, 235, 0.35)'*/}
          {/*    }*/}
          {/*  }}*/}
          {/*>*/}
          {/*  Add Agent*/}
          {/*</Button>*/}

          {/* <Button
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
            Restore Agent
          </Button> */}
        </div>
      </div>

      {/* === Table Section === */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Cog size={22} className="text-blue-600" /> List of Service Agents
        </h2>

        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
                <tr>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> name</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> email</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> city</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> assigned
                    counter
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> status</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {
                  filteredAgents?.map((agent, index) => {
                    return (
                      <tr key={agent?.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                        <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                        <td
                          className="p-4 text-center text-gray-700 whitespace-nowrap">{`${agent?.user?.first_name} ${agent?.user?.last_name}`}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{agent?.user?.email}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{agent?.user?.location}</td>
                        <td
                          className="p-4 text-center text-gray-700 whitespace-nowrap">{agent?.counter?.number || 'none'}</td>
                        <td className="p-4 text-center whitespace-nowrap">
                          <span
                            className={`px-3 py-1 text-sm font-semibold rounded-full ${agent?.user?.status === 'online'
                              ? 'text-green-700 bg-green-100'
                              : 'text-red-700 bg-red-100'
                              }`}
                          >
                            {agent?.user?.status === 'online' ? 'online' : 'offline'}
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
                              {agent.counter_id ?
                                <DropdownMenuItem
                                  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  <div
                                    onClick={() => {
                                      setLoading(true),
                                        navigate.push(`/manager/service-agent/form/change-counter/${agent.id}/${agent?.branch_id}/${agent.counter_id}`)
                                    }}>
                                    Change Counter
                                  </div>
                                </DropdownMenuItem>
                                :
                                <DropdownMenuItem
                                  className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                  <div onClick={() => {
                                    setLoading(true),
                                      navigate.push(`/manager/service-agent/form/assign-counter/${agent.id}/${agent?.branch_id}`)
                                  }}>
                                    Assign Counter
                                  </div>
                                </DropdownMenuItem>
                              }

                              {/* <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                                onClick={
                                  () => {
                                    setOpenDialog(true)
                                    setAgentId(agent?.id)
                                  }}
                              >
                                Archive Agent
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

        {openDialog && (
          <ArchiveAgent open={openDialog} onClose={closeDialog} agentId={agentId} />
        )}
      </div>

      {/* === Search User Dialog === */}
      <AddServiceAgent open={searchUserDialog} onClose={closeSearchUserDialog} onSuccess={() => {
        setSearchUserDialog(false)
        setReload(true)
      }}
      />

      <RestoreAgent open={restoreDialog} onClose={closeRestoreDialog} onSuccess={() => {
        setRestoreDialog(false)
        setReload(true)
      }} />
    </div>
  )
}
