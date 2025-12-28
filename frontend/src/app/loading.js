'use client'

import { useLoader } from '@/context/LoaderContext'
import { BeatLoader } from 'react-spinners'
import Box from '@mui/material/Box'
import { keyframes } from '@mui/system'

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

export default function Loader() {
  const { loading } = useLoader()

  if (!loading) return null

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        animation: `${fadeIn} 0.3s ease forwards`
      }}
    >
      <Box
        sx={{
          padding: 3,
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          borderRadius: 4,
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <BeatLoader loading={true} size={15} color='#6d28d9' />
      </Box>
    </Box>
  )
}
