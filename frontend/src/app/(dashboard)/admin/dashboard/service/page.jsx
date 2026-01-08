'use client'

import React, {useEffect, useState} from 'react'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import Table from '@views/dashboard/Table.jsx'
import ArchiveService from '@/app/(dashboard)/admin/dialog/ArchiveService.jsx'
import RestoreService from '@/app/(dashboard)/admin/dialog/RestoreService.jsx'

import {Button} from '@mui/material'
import {Cog, Activity, Archive, ShieldX, Search, EllipsisVertical} from 'lucide-react'
import Link from 'next/link'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import ActiveManager from '@/app/(dashboard)/admin/dialog/ActiveManager.jsx'
import InActiveManager from '@/app/(dashboard)/admin/dialog/InactiveManager.jsx'
import ArchiveManager from '@/app/(dashboard)/admin/dialog/RemoveManager.jsx'
import Card from '@mui/material/Card'
import axios from 'axios'
import axiosAuth from "@/lib/axios.js";
import {useLoader} from "@/context/LoaderContext.js";
import {useRouter} from "next/navigation";

export default function Page() {
  const navigate = useRouter()
  const {setLoading} = useLoader();

  const [serviceId, setServiceId] = useState()
  const [openArchiveDialog, setOpenArchiveDialog] = useState(false)
  const closeArchiveDialog = () => {
    setOpenArchiveDialog(false)
  }

  const [services, setServices] = useState([])
  const [totalServices, setTotalServices] = useState()
  const [totalArchivedServices, setTotalArchivedServices] = useState()
  const [activeInBranches, setBranches] = useState()
  const activeService = async (serviceId) => {

    try {

      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/get/service/branches/${serviceId}`)
      setBranches(res.data.branches)

    } catch (e) {

      console.log(e)

    } finally {
      setLoading(false)
    }
  }


  const getServices = async () => {
    try {
      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_SERVICE_ENDPOINT}/service`)
      setServices(res.data.services)
      console.log(res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getServices()
  }, [])

  const [search, setSearch] = useState('')
  const [filteredServices, setFilter] = useState([])

  useEffect(() => {

    if (!search) {
      setFilter(services)
    } else {
      setFilter(
        services.filter((service) =>
          (`${service?.name}`).toLowerCase().includes(search.toLowerCase()) ||
          (`${service?.code}`).toLowerCase().includes(search.toLowerCase())
        )
      )
    }
  }, [services, search])

  const [restoreServiceDialog, setRestoreServiceDialog] = useState()
  const closeRestoreServiceDialog = () => {
    setRestoreServiceDialog(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">
          Manage Services
        </h1>
        <p className="text-gray-500">
          Monitor, edit, and organize your service offerings efficiently
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <CustomCard color="blue" heading="Total Services" icon={Cog} number={services?.length}/>
        {/*<CustomCard color="gray" heading="Archived Services" icon={Archive} number={0} />*/}
      </div>

      {/* Search and Action Bar */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100 mb-10">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20}/>
          <input
            name={'search'}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search services..."
            className="w-72 h-11 rounded-xl border border-gray-300 bg-gray-50 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
        </div>

        <div className={'flex'}>
          <div onClick={() => {
            setLoading(true),
              navigate.push('/admin/forms/add-service')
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
              + Add Service
            </Button>
          </div>

          <Button
            onClick={() => setRestoreServiceDialog(true)}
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
            Restore Service
          </Button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Cog size={22} className="text-blue-600"/> List of Services
        </h2>

        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
              <tr>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> code</th>
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> name</th>
                {/*<th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Active in Branches </th>*/}
                <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> actions
                </th>
              </tr>
              </thead>

              <tbody>
              {
                filteredServices?.map((service, index) => {
                  return (
                    <tr key={service.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                      <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                      <td
                        className="p-4 text-center text-gray-700 whitespace-nowrap">{`${service.code}`}</td>
                      <td className="p-4 text-center text-gray-700 whitespace-nowrap">{service.name}</td>
                      {/*<td className="p-4 text-center text-gray-700 whitespace-nowrap">{activeInBranches}</td>*/}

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
                                  navigate.push(`/admin/forms/update-service/${service.id}`)
                              }}>Edit Service
                              </div>
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                              onClick={() => {
                                setServiceId(service.id)
                                setOpenArchiveDialog(true)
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

              {restoreServiceDialog && (
                <RestoreService open={restoreServiceDialog} onClose={closeRestoreServiceDialog}/>
              )

              }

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
          <ArchiveService open={openArchiveDialog} onClose={closeArchiveDialog} id={serviceId}/>
        )}
      </div>
    </div>
  )
}
