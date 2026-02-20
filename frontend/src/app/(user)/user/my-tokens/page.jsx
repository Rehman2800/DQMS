'use client'

import TokenCard from '@/app/(user)/Component/TokenCard.jsx'
import { useEffect, useState } from 'react'
import axiosAuth from "@/lib/axios.js";
import { useAuth } from "@/hooks/useAuth.js";
import {Skeleton} from "@mui/material";

export default function BasicCard() {
  const user = useAuth();
  const [tokens, setTokens] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const [userId,setUserId] = useState()
  useEffect(() => {
    setUserId(user.id)
  }, [user.id]);


  const getTokens = async () => {
    if (!userId) return;
    try {
      setIsLoading(true);
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/my/tokens/${userId}`);
      setTokens(res.data.tokens || []);
    } catch (error) {
      console.error("Failed to fetch tokens:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getTokens();
  }, [userId]);

  useEffect(() => {
    if (refresh) {
      getTokens();
      setRefresh(false);
    }
  }, [refresh]);

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              My Tokens
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Manage and view your currently booked service tokens.
            </p>
          </div>

          <div className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
            <span className="relative flex h-3 w-3 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-700">
              {tokens.length} Active {tokens.length === 1 ? 'Token' : 'Tokens'}
            </span>
          </div>
        </div>

        {/* Content Grid */}
        { tokens.length > 0 ? (
          <div className="grid xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 animate-in fade-in duration-700">
            {tokens.map((token) => (
              <div key={token?.id} className="transition-transform duration-300 hover:scale-[1.02]">
                <TokenCard token={token} refresh={setRefresh} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900">No tokens found</h3>
            <p className="text-gray-500">You haven't booked any tokens yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
