'use client'

import React, { useEffect, useState } from 'react'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import { Cog, Activity, ShieldX, EllipsisVertical } from 'lucide-react'
import MarkServiceInactive from '@/app/(dashboard)/branch-admin/service/dialog/MarkServiceInactive.jsx'
import RemoveService from '@/app/(dashboard)/branch-admin/dialog/RemoveService.jsx'
import { Button } from '@mui/material'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import Card from '@mui/material/Card'
import axios from 'axios'
import { useParams } from 'next/navigation'

const ManageCounterPage = () => {
  const params = useParams();
  const counterId = params.id;

  const [services, setServices] = useState([])
  const getServices = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_COUNTER_ENDPOINT}/get/counter/services/${counterId}`)
      console.log(res)
      setServices(res.data.counter.services)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getServices()
  }, [])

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

  return (
    <div className="p-8">
      {/* Page Header */}
      <div
        className="bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 text-white p-8 rounded-2xl shadow-lg mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">Manage Counter</h1>
          <p className="text-lg mt-1 opacity-90">
            Counter <span className="font-semibold">#1</span> — Assigned Agents: <span className="font-semibold">Ali, Asif</span>
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="contained"
            color="error"
            sx={{
              borderRadius: '12px',
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Close Booking
          </Button>
          <Button
            variant="contained"
            color="warning"
            sx={{
              borderRadius: '12px',
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Close Counter
          </Button>
        </div>
      </div>

      {/* Statistic Cards */}
      <div className="flex flex-wrap justify-between gap-6 mb-12">
        <CustomCard color="blue" heading="Total Services" icon={Cog} number="3" />
        <CustomCard color="green" heading="Active Services" icon={Activity} number="2" />
        <CustomCard color="red" heading="Inactive Services" icon={ShieldX} number="1" />
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Services on This Counter</h3>
        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
              <tr>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Code</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Name</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Avg Wait
                  Time
                </th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Status</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> actions
                </th>
              </tr>
              </thead>

              <tbody>
              {
                services?.map((service, index) => {
                  return (
                    <tr key={service?.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                      <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                      <td
                        className="p-4 text-center text-gray-700 whitespace-nowrap">{service.code}</td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">{service.name}</td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">{service.pivot.est_wait_time}</td>
<td>
              <span
                className={`px-3 py-1 text-sm font-semibold rounded-full ${
                  service?.pivot?.service_status === 'active'
                    ? 'text-green-700 bg-green-100'
                    : 'text-red-700 bg-red-100'
                }`}
              >
                {service?.pivot?.service_status === 'active' ? 'active' : 'inactive'}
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
                            {service ?
                              <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                                Mark Inactive
                              </DropdownMenuItem>
                              :
                              <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer">
                               Mark Active
                              </DropdownMenuItem>
                            }

                            <DropdownMenuItem
                              className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                              onClick={
                                () => {
                                  setOpenDialog(true)
                                  setAgentId(agent?.id)
                                }}
                            >
                              Archive Service
                            </DropdownMenuItem>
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

        {/* Dialogs */}
        {openDialog && dialogLabel === 'Mark Inactive' && (
          <MarkServiceInactive open={openDialog} onClose={closeDialog} />
        )}

        {openDialog && dialogLabel === 'Remove Service' && (
          <RemoveService open={openDialog} onClose={closeDialog} />
        )}
      </div>
    </div>
  )
}

export default ManageCounterPage
