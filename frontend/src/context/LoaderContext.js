'use client'
import {createContext, useContext, useState} from 'react'
import {BarLoader, BeatLoader, BounceLoader, ClimbingBoxLoader, RiseLoader} from 'react-spinners'
import Box from '@mui/material/Box'
import {keyframes} from '@mui/system'


const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

const LoaderContext = createContext(null)

export function LoaderProvider({children}) {
  const [loading, setLoading] = useState(false)

  return (
    <LoaderContext.Provider value={{loading, setLoading}}>
      {children}

      {loading && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(255, 255, 255, 0.6)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)', //This makes sure that it works on safari browser.
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9998,
            animation: `${fadeIn} 0.3s ease forwards`
          }}
        >

          <RiseLoader loading={true} size={15} color='#6d28d9'/>

        </Box>
      )}
    </LoaderContext.Provider>
  )
}

export function useLoader() {
  const ctx = useContext(LoaderContext)
  if (!ctx) throw new Error('useLoader must be used inside LoaderProvider')
  return ctx
}
