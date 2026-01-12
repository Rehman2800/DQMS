'use client'

import React, {useEffect, useState} from 'react'
import axios from 'axios';
import {useParams} from 'next/navigation';
import RedirectCard from './RedirectCard';
import Cookies from 'js-cookie'
import axiosAuth from "@/lib/axios.js";
import {useLoader} from "@/context/LoaderContext.js";
import {useAuth} from "@/hooks/useAuth.js";


function page() {
  const {setLoading} = useLoader()
  const user = useAuth();

  const params = useParams();
  const tokenId = params.id;

  const [counters, setCounters] = useState([]);
  const getCountersToRedirect = async () => {
    if (!user) {
      return
    }
    try {
      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/redirected/token/counters/${user?.employees?.branch_id}/${tokenId}`);
      console.log("Response", res);
      setCounters(res.data.counters);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCountersToRedirect();
  }, [user.id])


  return (
    <>
      {counters.length === 0 ? (
        <div className="mt-10 text-center text-gray-600 text-lg font-semibold">
          No counters available to redirect.
        </div>
      ) : (
        <h1 className='mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4'>
          {counters.map((counter, index) => (
            <RedirectCard key={counter?.id || index} counter={counter} tokenId={tokenId}/>
          ))}
        </h1>
      )}
    </>
  );

}

export default page
