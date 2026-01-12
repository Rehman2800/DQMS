import { Button, containerClasses } from '@mui/material'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ListOrdered, Hash, Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";


export default function RedirectCard({ counter, tokenId }) {
  const navigate = useRouter();

  const [queue, setQueue] = useState([])
  const [currentToken, setCurrentToken] = useState()

  const getQueue = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/queue/${counter?.id}`)
      console.log(res)
      setQueue(res.data.tokens)
      setCurrentToken(res.data.currently_serving);
    } catch (error) {
      console.error(error)
    }
  }

  const assignToken = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/assign/token/${counter?.id}/${tokenId}`)

      if (res.data.status === true) {
        toast.success(res.data.message);
        navigate.push('/manager/redirect-customer');
      }
    } catch (error) {
      console.error('Assign Token', error)
      toast.error("Failed to redirect");
    }
  }

  useEffect(() => {
    getQueue()
  }, [counter?.id])


  return (
    <Card
      className="w-full max-w-sm bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200">

      {/* Header */}
      <CardHeader className="px-6 pt-6 pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Counter {counter?.number}
            </CardTitle>
            <p className="text-sm text-gray-500 mt-1">
              Serving service type
            </p>
          </div>
        </div>
      </CardHeader>

      {/* Body */}
      <CardContent className="px-6 space-y-4">

        {/* Queue Length */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ListOrdered size={18} className="text-gray-500" />
            <span className="text-sm text-gray-600"> Queue Length</span>
          </div>
          <span className="text-sm font-medium text-gray-800">{queue?.length ?? 0}</span>
        </div>

        {/* Current Token */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hash size={18} className="text-gray-500" />
            <span className="text-sm text-gray-600">Current Token</span>
          </div>
          <span className="text-sm font-medium text-gray-800">{currentToken?.number ?? '-'}</span>
        </div>

        {/* Total Wait Time */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-gray-500" />
            <span className="text-sm text-gray-600">Total Wait Time</span>
          </div>
          <span className="text-sm font-medium text-gray-800">{'-'}</span>
        </div>

      </CardContent>

      {/* Footer */}
      <CardFooter className="px-6 pb-6">
        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: '#4f46e5',
            textTransform: 'none',
            fontSize: '0.9rem',
            fontWeight: 600,
            borderRadius: '0.75rem',
            padding: '10px 0',
            '&:hover': {
              backgroundColor: '#4338ca'
            }
          }}
          onClick={assignToken}
          // disabled={!token?.id}
        >
          Assign Token
        </Button>
      </CardFooter>
    </Card>
  )
}
