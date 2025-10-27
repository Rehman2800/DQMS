'use client'
import Card from '@mui/material/Card'
import { useState } from 'react'
import tableStyles from '@core/styles/table.module.css'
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

  const renderStatus = status => {
    let badgeColor = ''
    let textColor = ''
    if (status?.toLowerCase() === 'active') {
      badgeColor = 'bg-green-100'
      textColor = 'text-green-700'
    } else if (['inactive', 'banned', 'cancel'].includes(status?.toLowerCase())) {
      badgeColor = 'bg-red-100'
      textColor = 'text-red-700'
    } else if ('archive'.includes(status?.toLowerCase())) {
      badgeColor = 'bg-gray-100'
      textColor = 'text-gray-700'
    }
    return <span className={`px-3 py-1 rounded-full text-sm font-medium ${badgeColor} ${textColor}`}>{status}</span>
  }

  const keys = Object.keys(table_data[0])
  const router = useRouter();
  const handleAction = (action) => {
    if (action.action === 'dialog') {
      handleDialog(true, action.label);
    } else if (action.action === 'navigate') {
      router.push(action.link);
    }
  }

  return (
    <Card>
      <div className='overflow-x-auto'>
        <table className={`${tableStyles.table} w-full border border-gray-200`}>
          <thead className='bg-gray-100'>
            <tr>
              {column_name.map((col, index) => (
                <th
                  key={index}
                  className='p-3 text-center align-middle font-semibold text-gray-700 border-b border-gray-200'
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentRecords.map((row, index) => (
              <tr key={index} className='hover:bg-gray-50'>
                <td className='p-3 text-center align-middle border-b border-gray-200'>{startIndex + index + 1}</td>

                {keys.map(key => (
                  <td key={key} className='p-3 text-center align-middle border-b border-gray-200 text-gray-700'>
                    {key.toLowerCase() === 'status' ? renderStatus(row[key]) : row[key]}
                  </td>
                ))}

                <td className='text-center'>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className='p-2 hover:bg-gray-100 rounded-full'>
                        <EllipsisVertical className='h-5 w-5' />
                      </button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align='end' className='w-44'>
                      {actions.map((action, i) => (
                        <DropdownMenuItem
                          key={i}
                          onClick={(() => handleAction(action))}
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

      {/* Pagination visible only if >10 records */}
      {
        table_data.length > recordsPerPage && (
          <div className='flex justify-center items-center py-4'>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href='#' onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} />
                </PaginationItem>

                {[...Array(totalPages)].map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink href='#' isActive={currentPage === i + 1} onClick={() => setCurrentPage(i + 1)}>
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext href='#' onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )
      }
    </Card >
  )
}

export default Table
