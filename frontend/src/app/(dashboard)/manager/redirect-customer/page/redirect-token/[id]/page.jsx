'use client'

import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useParams } from 'next/navigation';
import RedirectCard from './RedirectCard';



function page() {

    const branchId = 1;
    const params = useParams();
    const tokenId = params.id;


    const [counters, setCounters] = useState([]);
    const getCountersToRedirect = async () => {
        try {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_TOKEN_ENDPOINT}/get/redirected/token/counters/${branchId}/${tokenId}`);
            console.log("Response", res);
            setCounters(res.data.counters);

        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getCountersToRedirect();
    }, [])


    return (
        <>
            {counters.length === 0 ? (
                <div className="mt-10 text-center text-gray-600 text-lg font-semibold">
                    No counters available to redirect.
                </div>
            ) : (
                <h1 className='mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4'>
                    {counters.map((counter, index) => (
                        <RedirectCard key={counter?.id || index} counter={counter} tokenId={tokenId} />
                    ))}
                </h1>
            )}
        </>
    );

}

export default page
