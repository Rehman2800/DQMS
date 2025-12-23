'use client'

import React, { useEffect, useState } from 'react'
import Table from '@views/dashboard/Table.jsx'
import CancelToken from '@/app/(dashboard)/manager/redirect-customer/dialog/CancelToken.jsx'
import { Button } from '@mui/material'
import CustomCard from '@views/card-basic/CustomCard.jsx'
import { Activity, ShieldX, Cog, EllipsisVertical } from 'lucide-react'
import axios from 'axios'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu.jsx'
import Link from 'next/link.js'
import Card from '@mui/material/Card'
import Cookies from 'js-cookie'
import { useEffectOnce } from 'react-use'


const Page = () => {
  const [user,setUser] = useState()
  useEffect(() => {
    setUser(JSON.parse(Cookies.get('user')))
  }, [])

  const [clients, setClients] = useState([])

  const getRedirectedClients = async () => {
    if (!user)
      return

    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/redirected/${user?.employees?.branch_id}`)
      console.log(res)
      if (res.data.status === true) {
        setClients(res.data.token)
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getRedirectedClients()
  }, [user])


  const [triggerRefresh, setTriggerRefresh] = useState(false);

  useEffect(() => {
    getRedirectedClients()
    setTriggerRefresh(false)

  }, [triggerRefresh]);


  const actions = [
    { label: 'Redirect Token', action: 'navigate', link: '/manager/pages/redirect-token' },
    { label: 'Cancel Token', action: 'dialog' }
  ]

  const [tokenId, setTokenId] = useState(null);
  const [openCancelDialog, setOpenCancelDialog] = useState(false)
  const closeCancelDialog = () => {
    setOpenCancelDialog(false)
  }

  return (
    <div className="p-8">
      {/* Page Header */}
      <div
        className="bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 text-white p-8 rounded-2xl shadow-lg mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">Redirected Tokens Today</h1>

        </div>
      </div>

      {/* Optional Stats Cards */}
      <div className="flex flex-wrap justify-between gap-6 mb-12">
        <CustomCard color="blue" heading="Total Tokens" icon={Cog} number="10" />
        <CustomCard color="purple" heading="Tokens Redirected" icon={Activity} number="7" />
        <CustomCard color="red" heading="Cancelled Tokens" icon={ShieldX} number="3" />
      </div>

      {/* Search Box */}
      <div className="bg-white w-full rounded-2xl shadow-md p-4 mb-6">
        <input
          type="text"
          placeholder="Search..."
          className="h-10 w-30 rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 pl-5 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Tokens List</h3>


        <Card
          className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
                <tr>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> #</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Client
                    Name
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Token
                    Number
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Service
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Counter
                    Number
                  </th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> Reason</th>
                  <th className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"> actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {clients.length === 0 && (
                  <tr>
                    <td colSpan="7" className="py-16">
                      <div className="flex flex-col items-center justify-center text-gray-400">
                        <div className="bg-gray-100 p-6 rounded-full shadow-sm mb-4">
                          <ShieldX size={40} className="text-gray-500" />
                        </div>
                        <p className="text-lg font-semibold">No Redirected Tokens</p>
                        <p className="text-sm text-gray-500 mt-1">There are no redirected tokens at the moment.</p>
                      </div>
                    </td>
                  </tr>
                )}
                {
                  clients?.map((client, index) => {
                    return (
                      <tr key={client?.id || index}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100">
                        <td className="p-4 text-center text-gray-600 font-medium">{index + 1}</td>
                        <td
                          className="p-4 text-center text-gray-700 whitespace-nowrap">{`${client?.user?.first_name} ${client?.user?.last_name}`}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{client?.number}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{client?.service?.name}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{client?.counter?.number}</td>
                        <td className="p-4 text-center text-gray-700 whitespace-nowrap">{client?.redirect_reason}</td>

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
                                <Link href={`/manager/redirect-customer/page/redirect-token/${client?.id}`}>Redirect Token</Link>
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                                onClick={
                                  () => {
                                    setTokenId(client?.id)
                                    setOpenCancelDialog(true)
                                  }}
                              >
                                Cancel Token
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    )
                  })}


                {/* Dialog */}
                {openCancelDialog && (
                  <CancelToken open={openCancelDialog} onClose={closeCancelDialog} tokenId={tokenId} onSuccess={() => setTriggerRefresh(true)} />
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
