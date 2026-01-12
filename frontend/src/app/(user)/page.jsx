'use client'

import React, {useEffect, useState} from 'react'
import Link from "next/link";
import {Button} from "@mui/material";
import {ArrowForward} from "@mui/icons-material";
import {motion} from "framer-motion";
import Lottie from "lottie-react";

import queueAnimation from "@/animations/queue.json";
import {useAuth} from "@/hooks/useAuth.js";
import {useLoader} from "../../context/LoaderContext.js";
import {useRouter} from "next/navigation";

export default function Page() {
  const {setLoading} = useLoader();
  const navigate = useRouter();
  const user = useAuth();

  return (
    <div
      className="relative min-h-screen w-full bg-gradient-to-br from-[#eef2ff] via-[#e0e7ff] to-[#dbeafe] flex items-center justify-center overflow-hidden px-4">
      <motion.div
        animate={{y: [0, 15, 0]}}
        transition={{duration: 6, repeat: Infinity, ease: "easeInOut"}}
        className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-indigo-300/40 blur-3xl rounded-full mix-blend-multiply"
      />
      <motion.div
        animate={{y: [0, 25, 0]}}
        transition={{duration: 5, repeat: Infinity, ease: "easeInOut"}}
        className="absolute bottom-[-12%] right-[-12%] w-[380px] h-[380px] bg-blue-300/40 blur-3xl rounded-full mix-blend-multiply"
      />

      {/* Hero Section */}
      <div className="relative z-20 max-w-5xl flex flex-col items-center text-center gap-10">

        <motion.h1
          initial={{opacity: 0, y: 15}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight drop-shadow-lg"
        >
          Welcome, <span className="text-indigo-600"> {user?.first_name} </span>
        </motion.h1>

        <motion.p
          initial={{opacity: 0, y: 15}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.9}}
          className="text-lg md:text-xl text-gray-700 max-w-2xl font-light"
        >
          Queue management made modern — no waits, no stress.
        </motion.p>

        <motion.div
          initial={{opacity: 0, scale: 0.9}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.7}}
          className="w-[260px] md:w-[360px] flex items-center justify-center"
        >
          <Lottie animationData={queueAnimation} loop={true}/>

        </motion.div>

        <div onClick={() => {
          setLoading(true)
          navigate.push('/user/book-token')
        }}>

          <motion.div
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 1}}
          >
            <Button
              variant="contained"
              size="large"
              className="!bg-gradient-to-r !from-indigo-600 !to-blue-600 hover:!from-indigo-700 hover:!to-blue-700 !text-white !px-14 !py-5 !text-xl !rounded-full !font-bold shadow-xl hover:shadow-indigo-500/50 transform hover:scale-[1.05] transition-all"
              endIcon={<ArrowForward className="!text-3xl"/>}
            >
              Book Your Token
            </Button>
          </motion.div>
        </div>

        <p className="text-gray-600 text-md font-light">
          Smart • Fast • Elegant
        </p>
      </div>
    </div>
  );
}
