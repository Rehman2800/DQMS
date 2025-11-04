'use client'

import React, { useState } from 'react'
import { Button } from '@mui/material'
import Navbar from '@/app/(user)/Component/Navbar.jsx'
import Link from 'next/link'
export default function Page() {

  return (
    <>

      <div
        className="relative w-screen h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        {/* Animated Background */}
        {/*<div className="absolute inset-0 opacity-40">*/}
        {/*  <Lottie animationData={queueAnimation} loop={true} />*/}
        {/*</div>*/}

        {/* Center Button */}
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center">
            Welcome Rehman
          </h1>
          <p className="text-gray-600 text-lg text-center">
            Click below to book your token instantly
          </p>
          <Link href={'/book-token'}>
            <Button
              variant="contained"
              size="large"
              className="!bg-indigo-600 hover:!bg-indigo-700 !text-white !px-12 !py-4 !rounded-xl shadow-lg transition-all duration-300"
            >
              Book Token
            </Button>
          </Link>
        </div>
      </div>
    </>
  )
}
