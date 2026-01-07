'use client'

import React, { useEffect, useState, useMemo, useCallback } from 'react'
import { Search, Cog, EllipsisVertical } from 'lucide-react'
import { Button, Card } from '@mui/material'
import axios from 'axios'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'

// Components
import CustomCard from '@views/card-basic/CustomCard.jsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import ArchiveAgent from '@/app/(dashboard)/manager/service-agent/dialog/ArchiveAgent.jsx'
import AddServiceAgent from '@/app/(dashboard)/manager/service-agent/dialog/AddServiceAgent.jsx'
import RestoreAgent from '@/app/(dashboard)/manager/service-agent/dialog/RestoreAgent.jsx'

// Context
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from "@/lib/axios.js";

export default function Page() {
  const navigate = useRouter()
  const { setLoading } = useLoader()

  // --- State ---
  const [agents, setAgents] = useState([])
  const [search, setSearch] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [agentId, setAgentId] = useState(null)
  const [searchUserDialog, setSearchUserDialog] = useState(false)
  const [restoreDialog, setRestoreDialog] = useState(false)

  // Memoize user data from cookies to prevent re-parsing on every render
  const user = useMemo(() => {
    const userCookie = Cookies.get('user')
    try {
      return userCookie ? JSON.parse(userCookie) : null
    } catch (e) {
      return null
    }
  }, [])

  const branchId = user?.employees?.branch_id

  // --- Data Fetching ---
  const getAgents = useCallback(async () => {
    if (!branchId) return
    try {
      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/agents/${branchId}`)
      setAgents(res.data.agents || [])
    } catch (e) {
      console.error('Error fetching agents:', e)
    } finally {
      setLoading(false)
    }
  }, [branchId, setLoading])

  useEffect(() => {
    getAgents()
  }, [getAgents])

  // --- Optimized Derived State (useMemo) ---

  // 1. Calculate Stats automatically whenever 'agents' array changes
  const agentStats = useMemo(() => {
    const online = agents.filter(a => a.user?.status === 'online').length
    return {
      total: agents.length,
      online: online,
      offline: agents.length - online
    }
  }, [agents])

  // 2. Filter list automatically based on search input
  const filteredAgents = useMemo(() => {
    const term = search?.toLowerCase()
    if (!term) return agents

    return agents.filter((agent) => {
      const u = agent?.user
      return (
        `${u?.first_name} ${u?.last_name}`.toLowerCase().includes(term) ||
        u?.email?.toLowerCase().includes(term) ||
        u?.location?.toLowerCase().includes(term)
      )
    })
  }, [search, agents])

  // --- Handlers ---
  const handleReload = () => getAgents()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      {/* === Header Section === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">Service Agents</h1>
        <p className="text-gray-500">Overview of all service agents in your branch</p>
      </div>

      {/* === Summary Cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <CustomCard color="purple" heading="Total Agents" icon={Cog} number={agentStats.total} />
        <CustomCard color="green" heading="Online Agents" icon={Cog} number={agentStats.online} />
        <CustomCard color="red" heading="Offline Agents" icon={Cog} number={agentStats.offline} />
      </div>

      {/* === Search Section === */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name, email or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 outline-none focus:ring-2 focus:ring-blue-200 transition-all"
          />
        </div>
      </div>

      {/* === Table Section === */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Cog size={22} className="text-blue-600" /> List of Service Agents
        </h2>

        <Card className="w-full rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
              <tr>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">#</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">Name</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">Email</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">City</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">Counter</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">Status</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase text-sm">Actions</th>
              </tr>
              </thead>

              <tbody>
              {filteredAgents.map((agent, index) => (
                <tr key={agent?.id || index} className="hover:bg-blue-50/50 transition-all border-b border-gray-100">
                  <td className="p-4 text-center text-gray-600">{index + 1}</td>
                  <td className="p-4 text-center text-gray-700 font-medium">
                    {`${agent?.user?.first_name} ${agent?.user?.last_name}`}
                  </td>
                  <td className="p-4 text-center text-gray-700">{agent?.user?.email}</td>
                  <td className="p-4 text-center text-gray-700">{agent?.user?.location}</td>
                  <td className="p-4 text-center text-gray-700">{agent?.counter?.number || 'Unassigned'}</td>
                  <td className="p-4 text-center">
                      <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                        agent?.user?.status === 'online' ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'
                      }`}>
                        {agent?.user?.status || 'offline'}
                      </span>
                  </td>
                  <td className="p-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-2 hover:bg-blue-100 rounded-full transition-all">
                          <EllipsisVertical className="h-5 w-5 text-gray-600" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 bg-white shadow-xl rounded-xl border">
                        <DropdownMenuItem
                          onClick={() => {
                            setLoading(true)
                            const path = agent.counter_id ? 'change-counter' : 'assign-counter'
                            const counterSuffix = agent.counter_id ? `/${agent.counter_id}` : ''
                            navigate.push(`/manager/service-agent/form/${path}/${agent.id}/${agent.branch_id}${counterSuffix}`)
                          }}
                          className="cursor-pointer"
                        >
                          {agent.counter_id ? 'Change Counter' : 'Assign Counter'}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* --- Dialogs --- */}
      <AddServiceAgent
        open={searchUserDialog}
        onClose={() => setSearchUserDialog(false)}
        onSuccess={() => { setSearchUserDialog(false); handleReload(); }}
      />
      <RestoreAgent
        open={restoreDialog}
        onClose={() => setRestoreDialog(false)}
        onSuccess={() => { setRestoreDialog(false); handleReload(); }}
      />
      {openDialog && (
        <ArchiveAgent open={openDialog} onClose={() => { setOpenDialog(false); handleReload(); }} agentId={agentId} />
      )}
    </div>
  )
}
