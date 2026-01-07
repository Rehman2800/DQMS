'use client'

import TokenCard from '@/app/(dashboard)/(user)/Component/TokenCard.jsx'
import axios from 'axios'
import Cookies from 'js-cookie'
import { useEffect, useState } from 'react'
import axiosAuth from "@/lib/axios.js";

export default function BasicCard() {

  const userCookies = Cookies.get('user')
  const user = userCookies ? JSON.parse(userCookies) : null
  const userId = user ? user.id : null
  console.log('USER ID: ', userId)
  const [tokens, setTokens] = useState([])
  const getTokens = async () => {
    try {
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/my/tokens/${userId}`)
      console.log('Tokens: ', res)
      setTokens(res.data.tokens)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getTokens()
  }, [])

  const [refresh, setRefresh] = useState(false)
  useEffect(() => {
    getTokens()
    setRefresh(false)
  }, [refresh])

  return (
    <div className="container mx-auto mt-10 px-4 sm:px-6 md:px-10 lg:px-20">
      <h1 className="my-5 text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
        Tokens Booked {tokens?.length}
      </h1>

      <div
        className=" grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {
          tokens.map((token) => (
            <TokenCard key={token?.id} token={token} refresh={setRefresh} />
          ))
        }
      </div>
    </div>
  )
}
