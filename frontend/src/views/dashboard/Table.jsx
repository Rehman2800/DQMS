'use client'
import Card from '@mui/material/Card'
import { useState } from 'react'
import { EllipsisVertical } from 'lucide-react'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from '@/components/ui/pagination'
import { useRouter } from 'next/navigation'

const Table = ({ column_name, table_data, actions, handleDialog }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const recordsPerPage = 10
  const totalPages = Math.ceil((table_data?.length || 0) / recordsPerPage)
  const startIndex = (currentPage - 1) * recordsPerPage
  const currentRecords = table_data?.slice(startIndex, startIndex + recordsPerPage)

  const router = useRouter()

  const renderStatus = status => {
    const normalized = status?.toLowerCase()
    const colors = {
      active: 'bg-green-100 text-green-700 border border-green-300',
      inactive: 'bg-red-100 text-red-700 border border-red-300',
      archive: 'bg-gray-100 text-gray-700 border border-gray-300',
      pending: 'bg-yellow-100 text-yellow-700 border border-yellow-300'
    }
    const colorClass = colors[normalized] || 'bg-blue-100 text-blue-700 border border-blue-300'
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
        {status}
      </span>
    )
  }

  const keys = Object.keys(table_data[0] || {})

  const handleAction = (action) => {
    if (action.action === 'dialog') {
      handleDialog(true, action.label)
    } else if (action.action === 'navigate') {
      router.push(action.link)
    }
  }

  return (
    <Card
      className="w-full rounded-2xl shadow-lg border border-gray-100 backdrop-blur-sm bg-white/70 overflow-hidden transition-all duration-300"
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 border-b border-gray-200">
            <tr>
              {column_name.map((col, i) => (
                <th
                  key={i}
                  className="p-4 text-center font-semibold text-gray-700 uppercase tracking-wide text-sm"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentRecords.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100"
              >
                <td className="p-4 text-center text-gray-600 font-medium">{startIndex + rowIndex + 1}</td>

                {keys.map(key => (
                  <td
                    key={key}
                    className="p-4 text-center text-gray-700 whitespace-nowrap"
                  >
                    {key.toLowerCase() === 'status' ? renderStatus(row[key]) : row[key]}
                  </td>
                ))}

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
                      {actions.map((action, i) => (
                        <DropdownMenuItem
                          key={i}
                          onClick={() => handleAction(action)}
                          className="hover:bg-blue-50 hover:text-blue-700 rounded-lg px-3 py-2 text-sm cursor-pointer"
                        >
                          {action.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table_data.length > recordsPerPage && (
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
  )
}

export default Table
